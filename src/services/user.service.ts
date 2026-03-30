import { env } from "@/env";
import { cookies } from "next/headers";

const API_URL = env.AUTH_URL; 

export const userService = {
  getSession: async () => {
    try {
      const cookieStore = await cookies();

      const res = await fetch(`${API_URL}/get-session`, {
        headers: {
          cookie: cookieStore.toString(),
        },
        cache: "no-store",
      });

      if (!res.ok) {
        throw new Error(`Request failed with status ${res.status}`);
      }

      const session = await res.json();
      return { data: session, error: null };
    } catch (err) {
      console.error("Failed to get session:", err);
      return { data: null, error: "Failed to get session" };
    }
  },
};