import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import { sql } from "@/lib/db";

export const { handlers, signIn, signOut, auth } = NextAuth({
  trustHost: true,
  providers: [Google],
  pages: {
    signIn: "/account",
  },
  callbacks: {
    async signIn({ user }) {
      if (!user.email) return false;
      await sql`
        INSERT INTO users (email, name, image)
        VALUES (${user.email}, ${user.name ?? null}, ${user.image ?? null})
        ON CONFLICT (email)
        DO UPDATE SET name = EXCLUDED.name, image = EXCLUDED.image
      `;
      return true;
    },
  },
});