import { cookies } from "next/headers"
import { AUTH_COOKIE_NAME, getSessionFromCookie } from "@/lib/auth"
import { TopBarClient } from "./topbar-client"

export async function TopBar() {
  const cookieStore = await cookies()
  const sessionValue = cookieStore.get(AUTH_COOKIE_NAME)?.value
  const user = getSessionFromCookie(sessionValue)

  return <TopBarClient user={user} />
}
