import { error } from "console";
import { cookies } from "next/headers";

export const userService = {
  getSession: async () => {
    try {
      const cookieStore = await cookies();

      const res = await fetch("http://localhost:5000/api/auth/get-session", {
        headers: {
          cookie: cookieStore.toString(),
        },
        cache: "no-store",
      });

      if (!res.ok) {
        throw new Error(`Request failed with status ${res.status}`);
      }

      const session = await res.json();
      console.log(session);

      return {data: session, error:null};
    } catch (error) {
      console.error("Failed to get session:", error);
      return null;
    }
  },
};