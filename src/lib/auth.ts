import { convexAuthNextjsToken } from "@convex-dev/auth/nextjs/server";
import { fetchQuery } from "convex/nextjs";
import { api } from "../../convex/_generated/api";

/**
 * Server-side helper: fetch the current user in Server Components or Route Handlers.
 * Usage: const user = await getServerUser();
 */
export async function getServerUser() {
  try {
    const token = await convexAuthNextjsToken();
    if (!token) return null;
    return await fetchQuery(api.users.me, {}, { token });
  } catch {
    return null;
  }
}