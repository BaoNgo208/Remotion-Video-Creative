import { randomUUID } from "node:crypto";
import type { CreateTask } from "./contract";
import type { createRenderer } from "./render";

export type TaskStatus = {
  task_id: string;
  status: "queued" | "processing" | "completed" | "failed";
  progress: number;
  video_url: string | null;
  error: string | null;
  created_at: string;
  updated_at: string;
};

export const maxPendingTasks = 8;
export const maxTaskFrames = 18_000;

const update = (task: TaskStatus, patch: Partial<TaskStatus>) =>
  Object.assign(task, patch, { updated_at: new Date().toISOString() });

export class TaskQueue {
  private readonly tasks = new Map<string, TaskStatus>();
  private readonly pending: { task: TaskStatus; input: CreateTask }[] = [];
  private running = false;

  constructor(private readonly render: ReturnType<typeof createRenderer>) {}

  get(taskId: string) {
    return this.tasks.get(taskId);
  }

  enqueue(input: CreateTask): TaskStatus | undefined {
    if (this.pending.length >= maxPendingTasks) return;
    const id = randomUUID();
    const now = new Date().toISOString();
    const task: TaskStatus = {
      task_id: id,
      status: "queued",
      progress: 0,
      video_url: null,
      error: null,
      created_at: now,
      updated_at: now,
    };
    this.tasks.set(id, task);
    this.pending.push({ task, input });
    const accepted = { ...task };
    void this.drain();
    return accepted;
  }

  private async drain() {
    if (this.running) return;
    this.running = true;
    try {
      for (let next = this.pending.shift(); next; next = this.pending.shift()) {
        const { task, input } = next;
        update(task, { status: "processing" });
        try {
          await this.render(task.task_id, input, (percent) => {
            const progress = Math.min(99, Math.floor(percent));
            if (progress > task.progress) update(task, { progress });
          });
          update(task, {
            status: "completed",
            progress: 100,
            video_url: `/api/v1/tasks/${task.task_id}/video`,
          });
        } catch (error) {
          console.error(`Render task ${task.task_id} failed`, error);
          update(task, {
            status: "failed",
            error: "Render failed. Check the API server log.",
          });
        }
      }
    } finally {
      this.running = false;
    }
  }
}
