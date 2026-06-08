import { convexAuth } from "@convex-dev/auth/server";
import { Password } from "@convex-dev/auth/providers/Password";

export const { auth, signIn, signOut, store, isAuthenticated } = convexAuth({
  providers: [Password],
  callbacks: {
    async createOrUpdateUser(ctx, args) {
      if (args.existingUserId) {
        // User exists in auth system — patch with latest profile info
        await ctx.db.patch(args.existingUserId, {
          name: (args.profile.name as string) ?? undefined,
          email: (args.profile.email as string) ?? undefined,
        });
        return args.existingUserId;
      }

      // New user — insert into users table with our custom fields
      return await ctx.db.insert("users", {
        name:
          (args.profile.name as string) ??
          (args.profile.email as string)?.split("@")[0] ??
          "User",
        email: args.profile.email as string,
        role: "customer",
        isActive: true,
        createdAt: Date.now(),
      });
    },
  },
});