import { z } from "zod";

export const emailSchema = z.string().trim().email().max(255);

/**
 * Integration point for a real mailing-list provider.
 * No newsletter service is connected yet — this resolves without storing anything.
 */
export async function subscribeToNewsletter(email: string): Promise<{ stored: boolean }> {
  emailSchema.parse(email);
  return { stored: false };
}
