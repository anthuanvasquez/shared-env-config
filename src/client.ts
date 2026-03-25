import { z } from "zod";

const clientSchema = z.object({
  NEXT_PUBLIC_API_URL: z.string(),
});

export function getClientEnv() {
  return clientSchema.parse(process.env);
}
