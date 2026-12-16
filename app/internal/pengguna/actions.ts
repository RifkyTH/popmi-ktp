"use server"

import { revalidatePath } from "next/cache"
import { createServiceClient } from "@/lib/supabase/server"
import { cookies } from "next/headers"
import {
  AUTH_COOKIE_NAME,
  IMPERSONATOR_COOKIE_NAME,
  createSessionToken,
  getSessionFromCookie,
} from "@/lib/auth"
import type { User, UserRole } from "@/lib/auth"

const SESSION_COOKIE_OPTIONS = {
  httpOnly: false,
  secure: false,
  sameSite: "lax" as const,
  maxAge: 60 * 60 * 8,
  path: "/",
}

const IMPERSONATOR_COOKIE_OPTIONS = {
  httpOnly: true,
  secure: false,
  sameSite: "lax" as const,
  maxAge: 60 * 60 * 8,
  path: "/",
}

async function checkSuperAdmin() {
  const cookieStore = await cookies()
  const user = getSessionFromCookie(cookieStore.get(AUTH_COOKIE_NAME)?.value)
  if (!user || user.role !== "super_admin") {
    throw new Error("Akses ditolak: hanya Super Admin yang dapat mengelola pengguna.")
  }
  return user
}

async function verifyActiveSuperAdmin(userId: string): Promise<User> {
  const supabase = await createServiceClient()
  const { data: dbAdmin } = await supabase
    .from("pengguna")
    .select("id, nama, role, jabatan, username, desa, foto_url, ttd_url, aktif")
    .eq("id", userId)
    .single()

  if (!dbAdmin || dbAdmin.role !== "super_admin" || !dbAdmin.aktif) {
    throw new Error("Akses ditolak: akun Super Admin tidak valid atau nonaktif.")
  }

  return {
    id: dbAdmin.id,
    nama: dbAdmin.nama,
    role: dbAdmin.role as UserRole,
    jabatan: dbAdmin.jabatan,
    username: dbAdmin.username,
    desa: dbAdmin.desa ?? undefined,
    foto_url: dbAdmin.foto_url,
    ttd_url: dbAdmin.ttd_url,
  }
}

async function logSistem(supabase: any, aksi: string, keterangan: string, oleh: string) {
  await supabase.from("log_sistem").insert({ aksi, keterangan, oleh }).select()
}

export async function getPengguna() {
  await checkSuperAdmin()
  const supabase = await createServiceClient()
  const { data, error } = await supabase
    .from("pengguna")
    .select("id, nama, username, role, jabatan, desa, aktif, created_at")
    .order("created_at", { ascending: true })
  if (error) throw new Error(error.message)
  return data || []
}

export async function tambahPengguna(form: {
  nama: string
  username: string
  password: string
  role: UserRole
  jabatan: string
  desa?: string
}) {
  const admin = await checkSuperAdmin()
  const supabase = await createServiceClient()

  // Cek username sudah ada
  const { data: existing } = await supabase
    .from("pengguna")
    .select("id")
    .eq("username", form.username)
    .single()

  if (existing) throw new Error("Username sudah digunakan.")

  const { error } = await supabase.from("pengguna").insert({
    nama: form.nama,
    username: form.username,
    password: form.password,
    role: form.role,
    jabatan: form.jabatan,
    desa: form.desa || null,
    aktif: true,
  })

  if (error) throw new Error(error.message)
  
  await logSistem(supabase, "tambah_pengguna", `Menambahkan akun baru: ${form.nama} (${form.role})`, admin.nama)
  
  revalidatePath("/internal/pengguna")
}

export async function editPengguna(
  id: string,
  form: {
    nama: string
    role: UserRole
    jabatan: string
    desa?: string
    password?: string
  }
) {
  const admin = await checkSuperAdmin()
  const supabase = await createServiceClient()

  const updates: Record<string, string | null> = {
    nama: form.nama,
    role: form.role,
    jabatan: form.jabatan,
    desa: form.desa || null,
  }
  if (form.password && form.password.trim() !== "") {
    updates.password = form.password
  }

  const { error } = await supabase.from("pengguna").update(updates).eq("id", id)
  if (error) throw new Error(error.message)
    
  await logSistem(supabase, "edit_pengguna", `Mengubah data akun: ${form.nama}`, admin.nama)

  revalidatePath("/internal/pengguna")
}

export async function toggleAktifPengguna(id: string, aktif: boolean) {
  const admin = await checkSuperAdmin()
  const supabase = await createServiceClient()
  
  const { data: user } = await supabase.from("pengguna").select("nama").eq("id", id).single()
  
  const { error } = await supabase.from("pengguna").update({ aktif }).eq("id", id)
  if (error) throw new Error(error.message)
    
  await logSistem(supabase, "status_pengguna", `${aktif ? 'Mengaktifkan' : 'Menonaktifkan'} akun: ${user?.nama || id}`, admin.nama)

  revalidatePath("/internal/pengguna")
}

export async function hapusPengguna(id: string) {
  const admin = await checkSuperAdmin()
  const supabase = await createServiceClient()
  
  const { data: user } = await supabase.from("pengguna").select("nama").eq("id", id).single()
  
  const { error } = await supabase.from("pengguna").delete().eq("id", id)
  if (error) throw new Error(error.message)
    
  await logSistem(supabase, "hapus_pengguna", `Menghapus akun secara permanen: ${user?.nama || id}`, admin.nama)

  revalidatePath("/internal/pengguna")
}

export async function impersonatePengguna(targetUserId: string) {
  const cookieStore = await cookies()
  const currentSession = getSessionFromCookie(cookieStore.get(AUTH_COOKIE_NAME)?.value)
  const impersonatorSession = getSessionFromCookie(cookieStore.get(IMPERSONATOR_COOKIE_NAME)?.value)

  const candidateAdmin = impersonatorSession ?? currentSession
  if (!candidateAdmin) {
    throw new Error("Sesi tidak valid. Silakan login ulang.")
  }

  const dbAdmin = await verifyActiveSuperAdmin(candidateAdmin.id)
  const supabase = await createServiceClient()

  // Jika memilih akun super admin sendiri saat sedang impersonasi, kembalikan ke sesi asli
  if (impersonatorSession && targetUserId === dbAdmin.id) {
    cookieStore.set(AUTH_COOKIE_NAME, createSessionToken(dbAdmin), SESSION_COOKIE_OPTIONS)
    cookieStore.delete(IMPERSONATOR_COOKIE_NAME)
    await logSistem(
      supabase,
      "stop_impersonate",
      `Super Admin (${dbAdmin.nama}) mengakhiri sesi impersonasi`,
      dbAdmin.nama
    )
    revalidatePath("/internal", "layout")
    revalidatePath("/internal/beranda")
    revalidatePath("/internal/pengguna")
    return { ok: true, restored: true, targetNama: dbAdmin.nama, targetRole: dbAdmin.role }
  }

  if (!impersonatorSession && targetUserId === dbAdmin.id) {
    throw new Error("Anda sudah masuk menggunakan akun ini.")
  }

  const { data: targetUser, error } = await supabase
    .from("pengguna")
    .select("id, nama, role, jabatan, username, desa, foto_url, ttd_url, aktif")
    .eq("id", targetUserId)
    .single()

  if (error || !targetUser) {
    throw new Error("Akun pengguna tidak ditemukan.")
  }

  if (!impersonatorSession) {
    cookieStore.set(IMPERSONATOR_COOKIE_NAME, createSessionToken(dbAdmin), IMPERSONATOR_COOKIE_OPTIONS)
  }

  const targetSessionUser: User = {
    id: targetUser.id,
    nama: targetUser.nama,
    role: targetUser.role as UserRole,
    jabatan: targetUser.jabatan,
    username: targetUser.username,
    desa: targetUser.desa ?? undefined,
    foto_url: targetUser.foto_url,
    ttd_url: targetUser.ttd_url,
  }

  cookieStore.set(AUTH_COOKIE_NAME, createSessionToken(targetSessionUser), SESSION_COOKIE_OPTIONS)

  await logSistem(
    supabase,
    "impersonate",
    `Super Admin (${dbAdmin.nama}) melakukan impersonasi sebagai ${targetUser.nama} (@${targetUser.username} · ${targetUser.role})`,
    dbAdmin.nama
  )

  revalidatePath("/internal", "layout")
  revalidatePath("/internal/beranda")

  return { ok: true, restored: false, targetNama: targetUser.nama, targetRole: targetUser.role }
}

export async function stopImpersonation() {
  const cookieStore = await cookies()
  const impersonatorSession = getSessionFromCookie(cookieStore.get(IMPERSONATOR_COOKIE_NAME)?.value)

  if (!impersonatorSession) {
    cookieStore.delete(IMPERSONATOR_COOKIE_NAME)
    return { ok: false }
  }

  try {
    const dbAdmin = await verifyActiveSuperAdmin(impersonatorSession.id)
    const supabase = await createServiceClient()

    cookieStore.set(AUTH_COOKIE_NAME, createSessionToken(dbAdmin), SESSION_COOKIE_OPTIONS)
    cookieStore.delete(IMPERSONATOR_COOKIE_NAME)

    await logSistem(
      supabase,
      "stop_impersonate",
      `Super Admin (${dbAdmin.nama}) kembali dari mode impersonasi`,
      dbAdmin.nama
    )

    revalidatePath("/internal", "layout")
    revalidatePath("/internal/beranda")
    revalidatePath("/internal/pengguna")

    return { ok: true }
  } catch (err) {
    cookieStore.delete(IMPERSONATOR_COOKIE_NAME)
    throw err
  }
}
