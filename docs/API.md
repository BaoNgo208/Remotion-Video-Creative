# Local render API

Express runs on the Windows host. It submits jobs to the existing Structured Mode renderer. Run Remotion Studio in a separate terminal with `npm run dev`.

## Start the API

Run these PowerShell commands from the repository root.

```powershell
npm.cmd ci
$env:API_TOKEN = [Guid]::NewGuid().ToString('N') + [Guid]::NewGuid().ToString('N')
$env:API_HOST = '127.0.0.1'
$env:PORT = '3002'
npm.cmd run api
```

Run `npm.cmd ci` for a fresh checkout. Keep the token in a private credential store and use the same value in n8n and your PowerShell test session.

| Environment variable       | Default     | Meaning                                                                          |
| -------------------------- | ----------- | -------------------------------------------------------------------------------- |
| `API_TOKEN`                | Required    | 32–256 letters, digits, underscores or hyphens. Set a randomly generated secret. |
| `API_HOST`                 | `127.0.0.1` | Listener IP address. Use loopback for local access.                              |
| `PORT`                     | `3002`      | TCP port from 1 to 65535.                                                        |
| `API_RENDER_SCALE`         | `1.5`       | Exports at 1080 × 1920. Set `1` for 720 × 1280 test exports.                     |
| `API_RENDER_IS_PRODUCTION` | `true`      | Set to `false` for test renders.                                                 |
| `REMOTION_LICENSE_KEY`     | Optional    | Remotion license key when applicable.                                            |

For n8n in Docker Desktop on the same machine, try `http://host.docker.internal:3002` with the default loopback binding first. If your Docker networking cannot reach loopback, bind to a host IP reachable from Docker and scope the Windows Firewall inbound rule for that port to Docker traffic. A wildcard binding such as `0.0.0.0` listens on every IPv4 interface. Use it only with a firewall rule that limits access to the trusted local Docker network. Keep HTTP on the trusted local connection and avoid public proxies, public firewall rules, and router port forwarding. [Docker Desktop networking](https://docs.docker.com/desktop/features/networking/)

## Endpoints and responses

Every `/api/v1/` route requires `Authorization: Bearer <API_TOKEN>`. Only `/health` is unauthenticated.

| Method and path                   | Successful response                                                          |
| --------------------------------- | ---------------------------------------------------------------------------- |
| `GET /health`                     | `200` with `{"status":"ok"}`. Confirms the API process is responding.        |
| `GET /api/v1/compositions`        | `200` with the API composition allowlist and the default composition ID.     |
| `GET /api/v1/storyboard/schema`   | `200` with the raw Draft-07 JSON Schema for the storyboard object.           |
| `GET /api/v1/storyboard/example`  | `200` with the raw storyboard object shown below.                            |
| `POST /api/v1/tasks`              | `202` with a queued task and a relative status URL in the `Location` header. |
| `GET /api/v1/tasks/:taskId`       | `200` with the current task status.                                          |
| `GET /api/v1/tasks/:taskId/video` | `200` with `video/mp4`, or `206` for a valid byte-range request.             |

### List compositions

```json
{
  "compositions": [
    { "id": "EducationalMotionGraphics", "accepts_storyboard": true },
    { "id": "HistoricalStorytelling", "accepts_storyboard": true }
  ],
  "default_composition_id": "EducationalMotionGraphics"
}
```

### Create and poll a task

Send `Content-Type: application/json`. The body below renders the educational demo using its default storyboard.

```json
{ "composition_id": "EducationalMotionGraphics" }
```

For custom content, submit `{ "storyboard": <storyboard object> }`. Add `composition_id` to select another allowlisted composition. Both allowlisted compositions use the same storyboard input and derive duration from scene frames.

The task response has the same fields throughout its lifecycle. Here is a completed task response.

```json
{
  "task_id": "a92f43d6-f27e-4163-b750-a0ef3e02b6a3",
  "status": "completed",
  "progress": 100,
  "video_url": "/api/v1/tasks/a92f43d6-f27e-4163-b750-a0ef3e02b6a3/video",
  "error": null,
  "created_at": "2026-12-07T10:00:00.000Z",
  "updated_at": "2026-12-07T10:01:00.000Z"
}
```

The status is `queued`, `processing`, `completed`, or `failed`. Progress is an integer between 0 and 100. A queued job starts at 0. The `video_url` becomes available at completion, and `error` is populated on failure. Poll the status route until a terminal state, then prepend the API base URL to `video_url` and download with the same bearer credential.

| Status | Meaning                                                                                                                |
| ------ | ---------------------------------------------------------------------------------------------------------------------- |
| `400`  | Invalid JSON, task shape, storyboard, asset, or frame count. Validation errors may include `details` with field paths. |
| `401`  | Missing or invalid bearer token.                                                                                       |
| `404`  | Unknown route or task, or the completed file disappeared.                                                              |
| `409`  | The video route was called before a successful render. The response is the current task status.                        |
| `413`  | Request exceeds 1 MiB.                                                                                                 |
| `415`  | Unsupported request media type or encoding.                                                                            |
| `416`  | Requested byte range is outside the file.                                                                              |
| `429`  | The queue already has eight waiting jobs.                                                                              |

For example, an unauthenticated request returns `{"error":"Unauthorized"}`. Render errors are recorded against the task. Technical details stay in the API server log.

## PowerShell smoke test

Run this in a second terminal. Set `API_TOKEN` to the same secret in that terminal first.

```powershell
$base = 'http://127.0.0.1:3002'
$headers = @{ Authorization = "Bearer $env:API_TOKEN" }

Invoke-RestMethod "$base/health"
Invoke-RestMethod "$base/api/v1/compositions" -Headers $headers
$schema = Invoke-RestMethod "$base/api/v1/storyboard/schema" -Headers $headers
$example = Invoke-RestMethod "$base/api/v1/storyboard/example" -Headers $headers

$task = Invoke-RestMethod "$base/api/v1/tasks" -Method Post -Headers $headers `
  -ContentType 'application/json; charset=utf-8' `
  -Body (@{ composition_id = 'EducationalMotionGraphics' } | ConvertTo-Json)

# Use this POST body to test custom storyboard input.
# @{ storyboard = $example } | ConvertTo-Json -Depth 30

$deadline = (Get-Date).AddMinutes(10)
do {
  if ((Get-Date) -gt $deadline) { throw 'Timed out waiting for the render' }
  Start-Sleep -Seconds 2
  $task = Invoke-RestMethod "$base/api/v1/tasks/$($task.task_id)" -Headers $headers
  Write-Host "$($task.status) $($task.progress)%"
} while ($task.status -in 'queued', 'processing')

if ($task.status -ne 'completed') { throw $task.error }
Invoke-WebRequest "$base$($task.video_url)" -Headers $headers -OutFile 'out/api-demo.mp4'
```

## n8n HTTP Request nodes

Create a **Header Auth** credential named `Remotion API`. Set **Name** to `Authorization` and **Value** to `Bearer <your API_TOKEN>`. On each protected node set **Authentication** to **Generic Credential Type**, **Generic Auth Type** to **Header Auth**, and select **Remotion API**. For **Health**, use **None**. Keep **Include Response Headers and Status** off so the body reaches the next node directly. [n8n HTTP Request node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest/)

| Node name                     | Method | URL                                                                      | Response format           |
| ----------------------------- | ------ | ------------------------------------------------------------------------ | ------------------------- |
| Health                        | GET    | `http://host.docker.internal:3002/health`                                | JSON                      |
| Compositions                  | GET    | `http://host.docker.internal:3002/api/v1/compositions`                   | JSON                      |
| Storyboard Schema             | GET    | `http://host.docker.internal:3002/api/v1/storyboard/schema`              | JSON                      |
| Storyboard Example            | GET    | `http://host.docker.internal:3002/api/v1/storyboard/example`             | JSON                      |
| Queue Demo / Queue Storyboard | POST   | `http://host.docker.internal:3002/api/v1/tasks`                          | JSON                      |
| Poll Task                     | GET    | `{{ 'http://host.docker.internal:3002/api/v1/tasks/' + $json.task_id }}` | JSON                      |
| Download Video                | GET    | `{{ 'http://host.docker.internal:3002' + $json.video_url }}`             | File, output field `data` |

For **Queue Demo** and **Queue Storyboard**, turn on **Send Body**, choose **JSON** for **Body Content Type**, and select **Using JSON** under **Specify Body**.

- **Queue Demo** uses the fixed JSON `{"composition_id":"EducationalMotionGraphics"}`.
- **Queue Storyboard** after **Storyboard Example** uses the body expression `{{ { storyboard: $json } }}`.
- **Queue Storyboard** after a successful Ollama `/api/chat` response uses `{{ { storyboard: JSON.parse($json.message.content) } }}`.

Connect the queue node to a Wait node set to two seconds, then to **Poll Task**. Route `queued` and `processing` back through Wait, `completed` to **Download Video**, and `failed` to the workflow’s error branch. Bound the poll loop or workflow runtime. A second POST creates another job.

## Ollama structured output

Use the **Storyboard Schema** response directly as the `format` object for a local Ollama `POST /api/chat` request. In an n8n body expression, set `format` to `$('Storyboard Schema').first().json`, set `stream` to `false`, and supply your installed model and brief in `model` and `messages`. Ask the model for a storyboard object, then wrap its parsed `message.content` in `storyboard` at submission. Use the API schema endpoint for all ten scene types. The local API enforces additional checks such as unique IDs, subtitle bounds, and asset kind and existence. [Ollama structured outputs](https://docs.ollama.com/capabilities/structured-outputs)

This smaller `format` schema accepts a single title scene for a smoke test.

```json
{
  "type": "object",
  "additionalProperties": false,
  "required": ["version", "theme", "scenes"],
  "properties": {
    "version": { "const": 1 },
    "theme": {
      "enum": [
        "dark-educational",
        "historical-illustration",
        "minimal-editorial"
      ]
    },
    "scenes": {
      "type": "array",
      "minItems": 1,
      "maxItems": 1,
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": ["id", "type", "title", "durationInFrames"],
        "properties": {
          "id": { "const": "opening" },
          "type": { "const": "title" },
          "title": { "type": "string", "minLength": 1, "maxLength": 72 },
          "durationInFrames": {
            "type": "integer",
            "minimum": 30,
            "maximum": 180
          }
        }
      }
    }
  }
}
```

The example endpoint returns a storyboard with two scene types from the full schema.

```json
{
  "version": 1,
  "theme": "minimal-editorial",
  "locale": "vi-VN",
  "scenes": [
    {
      "id": "opening",
      "type": "title",
      "title": "Mưa rơi về đâu?",
      "motif": "orbit",
      "durationInFrames": 75
    },
    {
      "id": "answer",
      "type": "conclusion",
      "title": "Từ mái xuống bể",
      "takeaway": "1 mm mưa trên 1 m² tương đương 1 lít.",
      "durationInFrames": 90
    }
  ]
}
```

## Operational limits

- One render runs at a time with one worker. Up to eight jobs can wait. Custom storyboards are capped at 18,000 frames, or ten minutes at 30 FPS.
- The API bundles lazily and reuses that bundle for the process lifetime. Restart the API after changing source code or staged assets. The browser may need to download on first use.
- Task status and the queue live in memory. Completed files persist under `out/tasks/{taskId}/video.mp4`. After restart, previous task URLs are unavailable. Review disk usage and clean old files when they are no longer needed.
- Asset manifests may refer to existing image or audio files under `public/`. Supported image extensions are `.svg`, `.png`, `.jpg`, `.jpeg`, `.webp`, `.avif`, and `.gif`. Supported audio extensions are `.wav`, `.mp3`, `.ogg`, `.opus`, `.m4a`, `.aac`, and `.flac`. Keep staged media trusted. The API has no upload, URL-fetch, shell-command, or code-execution fields.
- n8n, Ollama and VietNeu TTS run as separate services. The API accepts structured input and renders artifacts.
