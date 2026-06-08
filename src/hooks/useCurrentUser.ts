import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";

export function useCurrentUser() {
  const user = useQuery(api.users.me);
  // undefined = still loading, null = not authenticated, object = authenticated
  const isLoading = user === undefined;
  const isAuthenticated = !!user;
  return { user: user ?? null, isLoading, isAuthenticated };
}