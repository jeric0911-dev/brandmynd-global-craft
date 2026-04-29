/**
 * Ambient types for Deno runtime (Supabase Edge Functions).
 * Stops the IDE from flagging Deno globals as errors.
 */
declare namespace Deno {
  export const env: {
    get(key: string): string | undefined;
  };
}
