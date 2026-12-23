import { createHash, timingSafeEqual } from "node:crypto";
import { join } from "node:path";
import express, { type ErrorRequestHandler } from "express";
import { buildTimeline } from "../storyboard/timeline";
import { readConfig } from "./config";
import {
  compositionIds,
  createTaskSchema,
  storyboardExample,
  storyboardJsonSchema,
} from "./contract";
import { createRenderer, taskVideoPath } from "./render";
import { maxTaskFrames, TaskQueue } from "./tasks";
import { validateAssets } from "./validate-assets";

function start() {
  const config = readConfig(process.env, process.cwd());
  const tasks = new TaskQueue(createRenderer(config));
  const app = express();
  const api = express.Router();
  const digest = (value: string) => createHash("sha256").update(value).digest();
  const expectedToken = digest(config.token);

  app.disable("x-powered-by");
  app.use((_request, response, next) => {
    response.set("Cache-Control", "no-store");
    next();
  });
  app.get("/health", (_request, response) => response.json({ status: "ok" }));

  api.use((request, response, next) => {
    const token = /^Bearer ([A-Za-z0-9_-]{32,256})$/i.exec(
      request.get("Authorization") ?? "",
    )?.[1];
    if (!token || !timingSafeEqual(digest(token), expectedToken)) {
      response.set("WWW-Authenticate", "Bearer");
      response.status(401).json({ error: "Unauthorized" });
      return;
    }
    next();
  });
  api.use(express.json({ limit: "1mb", strict: true }));
  api.get("/compositions", (_request, response) => {
    response.json({
      compositions: compositionIds.map((id) => ({
        id,
        accepts_storyboard: true,
      })),
      default_composition_id: compositionIds[0],
    });
  });
  api.get("/storyboard/schema", (_request, response) =>
    response.json(storyboardJsonSchema),
  );
  api.get("/storyboard/example", (_request, response) =>
    response.json(storyboardExample),
  );

  api.post("/tasks", async (request, response) => {
    if (!request.is("application/json")) {
      response.status(415).json({ error: "Expected application/json" });
      return;
    }
    const result = createTaskSchema.safeParse(request.body);
    if (!result.success) {
      response.status(400).json({
        error: "Invalid task request",
        details: result.error.issues.map(({ path, message }) => ({
          path: path.join("."),
          message,
        })),
      });
      return;
    }
    const { storyboard } = result.data;
    if (
      storyboard &&
      buildTimeline(storyboard).durationInFrames > maxTaskFrames
    ) {
      response.status(400).json({
        error: `A render may contain at most ${maxTaskFrames} frames`,
      });
      return;
    }
    const issue = await validateAssets(
      join(config.rootDirectory, "public"),
      storyboard?.assets,
    );
    if (issue) {
      response
        .status(400)
        .json({ error: "Invalid storyboard asset", details: [issue] });
      return;
    }
    const task = tasks.enqueue(result.data);
    if (!task) {
      response.status(429).json({ error: "Render queue is full" });
      return;
    }
    response.location(`/api/v1/tasks/${task.task_id}`).status(202).json(task);
  });

  api.get("/tasks/:taskId", (request, response) => {
    const task = tasks.get(request.params.taskId);
    if (!task) {
      response.status(404).json({ error: "Task not found" });
      return;
    }
    response.json(task);
  });
  api.get("/tasks/:taskId/video", (request, response, next) => {
    const task = tasks.get(request.params.taskId);
    if (!task) {
      response.status(404).json({ error: "Task not found" });
      return;
    }
    if (task.status !== "completed") {
      response.status(409).json(task);
      return;
    }
    response.type("video/mp4").sendFile(
      taskVideoPath(config.rootDirectory, task.task_id),
      {
        cacheControl: false,
      },
      (error) => {
        if (error) next(error);
      },
    );
  });

  app.use("/api/v1", api);
  app.use((_request, response) =>
    response.status(404).json({ error: "Route not found" }),
  );
  const handleError: ErrorRequestHandler = (
    error,
    _request,
    response,
    next,
  ) => {
    if (response.headersSent) {
      next(error);
      return;
    }
    switch (error.status) {
      case 400:
        response.status(400).json({ error: "Malformed request" });
        break;
      case 404:
        response.status(404).json({ error: "Video file not found" });
        break;
      case 413:
        response.status(413).json({ error: "Request exceeds 1 MiB" });
        break;
      case 415:
        response.status(415).json({ error: "Unsupported request encoding" });
        break;
      case 416:
        response
          .status(416)
          .json({ error: "Requested byte range is not satisfiable" });
        break;
      default:
        console.error(error);
        response.status(500).json({ error: "Internal API error" });
    }
  };
  app.use(handleError);

  app
    .listen(config.port, config.host, () => {
      console.log(`Render API listening on ${config.host}:${config.port}`);
    })
    .on("error", (error) => {
      console.error("API listener failed:", error.message);
      process.exitCode = 1;
    });
}

try {
  start();
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
