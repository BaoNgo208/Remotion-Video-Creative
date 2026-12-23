import { isIP } from "node:net";
import { z } from "zod";

const envSchema = z.object({
  API_HOST: z
    .string()
    .refine((host) => isIP(host) !== 0)
    .default("127.0.0.1"),
  PORT: z.coerce.number().int().min(1).max(65535).default(3002),
  API_TOKEN: z.string().regex(/^[A-Za-z0-9_-]{32,256}$/),
  API_RENDER_SCALE: z.enum(["1", "1.5"]).default("1.5"),
  API_RENDER_IS_PRODUCTION: z.enum(["true", "false"]).default("true"),
  REMOTION_LICENSE_KEY: z.string().min(1).optional(),
});

export function readConfig(env: NodeJS.ProcessEnv, rootDirectory: string) {
  const parsed = envSchema.safeParse(env);
  if (!parsed.success) {
    const keys = parsed.error.issues
      .map(({ path }) => path.join("."))
      .join(", ");
    throw new Error(`Invalid API configuration: ${keys}. See docs/API.md.`);
  }
  const config = parsed.data;
  return {
    host: config.API_HOST,
    port: config.PORT,
    token: config.API_TOKEN,
    scale: Number(config.API_RENDER_SCALE),
    isProduction: config.API_RENDER_IS_PRODUCTION === "true",
    licenseKey: config.REMOTION_LICENSE_KEY,
    rootDirectory,
  };
}

export type ApiConfig = ReturnType<typeof readConfig>;
