// types/next-auth.d.ts
import type { DefaultSession } from "next-auth";
import type { JWT as DefaultJWT } from "next-auth/jwt";
import type { Role } from "@prisma/client";

declare module "next-auth" {
    interface Session {
        user: {
            id: string;
            role: Role;
            username?: string | null;
            firstName?: string | null;
            lastName?: string | null;
            isEmailVerified: boolean;
        } & DefaultSession["user"];
    }

    interface User {
        id: string;
        role: Role;
        username?: string | null;
        firstName?: string | null;
        lastName?: string | null;
        isEmailVerified: boolean;
    }
}

declare module "next-auth/jwt" {
    interface JWT extends DefaultJWT {
        id: string;
        role: Role;
        username?: string | null;
        firstName?: string | null;
        lastName?: string | null;
        isEmailVerified: boolean;
    }
}
