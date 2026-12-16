import { cookies } from "next/headers"
import {
  AUTH_COOKIE_NAME,
  IMPERSONATOR_COOKIE_NAME,
  getSessionFromCookie,
  User,
  UserRole,
} from "@/lib/auth"
import { createServiceClient } from "@/lib/supabase/server"
import { Sidebar } from "@/components/internal/sidebar"
import { TopBar } from "@/components/internal/topbar"
import { LayoutWrapper } from "@/components/internal/layout-wrapper"
import {
  ImpersonationBanner,
  ImpersonatableAccount,
} from "@/components/internal/impersonation-banner"

export default async function InternalLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const cookieStore = await cookies()
  const sessionValue = cookieStore.get(AUTH_COOKIE_NAME)?.value
  const user = getSessionFromCookie(sessionValue)

  const impersonatorValue = cookieStore.get(IMPERSONATOR_COOKIE_NAME)?.value
  const impersonatorRaw = getSessionFromCookie(impersonatorValue)

  let banner: React.ReactNode = null

  if (user && impersonatorRaw) {
    const supabase = await createServiceClient()
    const { data: dbAdmin } = await supabase
      .from("pengguna")
      .select("id, nama, role, jabatan, username, desa, foto_url, ttd_url, aktif")
      .eq("id", impersonatorRaw.id)
      .single()

    if (dbAdmin && dbAdmin.role === "super_admin" && dbAdmin.aktif) {
      const verifiedImpersonator: User = {
        id: dbAdmin.id,
        nama: dbAdmin.nama,
        role: dbAdmin.role as UserRole,
        jabatan: dbAdmin.jabatan,
        username: dbAdmin.username,
        desa: dbAdmin.desa ?? undefined,
        foto_url: dbAdmin.foto_url,
        ttd_url: dbAdmin.ttd_url,
      }

      const { data: allUsers } = await supabase
        .from("pengguna")
        .select("id, nama, username, role, jabatan, aktif")
        .order("created_at", { ascending: true })

      banner = (
        <ImpersonationBanner
          currentUser={user}
          impersonator={verifiedImpersonator}
          accounts={(allUsers || []) as ImpersonatableAccount[]}
        />
      )
    }
  }

  return (
    <LayoutWrapper sidebar={<Sidebar user={user} />} topbar={<TopBar />} banner={banner}>
      {children}
    </LayoutWrapper>
  )
}
