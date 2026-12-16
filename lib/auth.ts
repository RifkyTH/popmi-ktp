import { createServiceClient } from "@/lib/supabase/server"

export type UserRole = "staf" | "kasi" | "kasi_pem" | "kasi_ekbang" | "kasi_kesos" | "sekretaris" | "kasi_ekobang" | "kasi_kessos" | "camat" | "admin" | "petugas" | "super_admin"
export type User = { 
  id: string; 
  nama: string; 
  role: UserRole; 
  jabatan: string; 
  username: string; 
  desa?: string;
  foto_url?: string | null;
  ttd_url?: string | null;
}

export const AUTH_COOKIE_NAME = "silat_session"
export const IMPERSONATOR_COOKIE_NAME = "silat_impersonator"

export async function loginFromSupabase(username: string, password: string): Promise<User | null> {
  const supabase = await createServiceClient()
  const { data } = await supabase
    .from("pengguna")
    .select("id, nama, role, jabatan, username, desa, foto_url, ttd_url")
    .eq("username", username)
    .eq("password", password)
    .eq("aktif", true)
    .single()
  return data || null
}

export function createSessionToken(user: User): string {
  // Simpan data lengkap agar layout bisa baca tanpa query DB tambahan
  const json = JSON.stringify({
    id: user.id,
    nama: user.nama,
    role: user.role,
    jabatan: user.jabatan,
    username: user.username,
    desa: user.desa || undefined,
    foto_url: user.foto_url || null,
    ttd_url: user.ttd_url || null,
  })
  const bytes = new TextEncoder().encode(json)
  let binary = ""
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i])
  }
  return btoa(binary)
}

export function getSessionFromCookie(cookieValue: string | undefined): User | null {
  if (!cookieValue) return null
  try {
    const binary = atob(cookieValue)
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0))
    const json = new TextDecoder().decode(bytes)
    const data = JSON.parse(json)
    return data as User
  } catch {
    return null
  }
}
