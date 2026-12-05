import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE, verifySession } from "./session";

export async function isAdmin(): Promise<boolean> {
  return verifySession(cookies().get(SESSION_COOKIE)?.value);
}

// Every admin page and server action calls this, so a bypassed middleware still can't change anything.
export async function requireAdmin(): Promise<void> {
  if (!(await isAdmin())) redirect("/admin/login");
}
