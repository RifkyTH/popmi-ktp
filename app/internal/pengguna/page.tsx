import { cookies } from "next/headers"
import { AUTH_COOKIE_NAME, getSessionFromCookie } from "@/lib/auth"
import { getPengguna } from "./actions"
import { PenggunaClient } from "./pengguna-client"

export const revalidate = 0

export default async function PenggunaPage() {
  const cookieStore = await cookies()
  const sessionUser = getSessionFromCookie(cookieStore.get(AUTH_COOKIE_NAME)?.value)
  const pengguna = await getPengguna()

  return <PenggunaClient penggunaList={pengguna} currentUserId={sessionUser?.id ?? ""} />
}

