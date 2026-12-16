import type { UserRole } from "@/lib/auth"

export const KASI_ROLES: UserRole[] = [
  "kasi",
  "kasi_pem",
  "kasi_ekbang",
  "kasi_kesos",
  "kasi_ekobang",
  "kasi_kessos",
]

export const PIMPINAN_ADMIN_ROLES: UserRole[] = [
  "super_admin",
  "admin",
  "camat",
  "sekretaris",
]

export const ROLE_LABELS: Record<UserRole, string> = {
  super_admin: "Super Admin",
  admin: "Admin",
  camat: "Camat",
  sekretaris: "Sekretaris",
  kasi_pem: "Kasi Pem",
  kasi_ekbang: "Kasi Ekbang",
  kasi_kesos: "Kasi Kesos",
  kasi: "Kasi Pem",
  kasi_ekobang: "Kasi Ekbang",
  kasi_kessos: "Kasi Kesos",
  staf: "Staf",
  petugas: "Petugas",
}

export type PortalModuleId =
  | "pelayanan"
  | "pengaduan"
  | "keuangan"
  | "sppd"
  | "disposisi"
  | "pemerintahan_desa"
  | "kepegawaian"
  | "aset"

export const MODULE_ROLE_ACCESS: Record<PortalModuleId, UserRole[]> = {
  pelayanan: ["super_admin", "admin", "camat", "sekretaris", ...KASI_ROLES, "staf"],
  pengaduan: ["super_admin", "admin", "sekretaris", ...KASI_ROLES, "petugas"],
  keuangan: ["super_admin", "admin", "camat", "sekretaris"],
  sppd: ["super_admin", "admin", "camat", "sekretaris", ...KASI_ROLES, "staf"],
  disposisi: ["super_admin", "admin", "camat", "sekretaris", ...KASI_ROLES],
  pemerintahan_desa: ["super_admin", "admin", "camat", "sekretaris", ...KASI_ROLES],
  kepegawaian: ["super_admin", "admin", "camat", "sekretaris"],
  aset: ["super_admin", "admin", "camat", "sekretaris"],
}

export const MODULE_ALLOWED_SUMMARY: Record<PortalModuleId, string> = {
  pelayanan: "Camat, Sekretaris, Kasi, Staf, Admin, & Super Admin",
  pengaduan: "Sekretaris, Kasi, Petugas Pengaduan, Admin, & Super Admin",
  keuangan: "Camat, Sekretaris, Admin, & Super Admin",
  sppd: "Camat, Sekretaris, Kasi, Staf, Admin, & Super Admin",
  disposisi: "Camat, Sekretaris, Kasi, Admin, & Super Admin",
  pemerintahan_desa: "Camat, Sekretaris, Kasi, Admin, & Super Admin",
  kepegawaian: "Camat, Sekretaris, Admin, & Super Admin",
  aset: "Camat, Sekretaris, Admin, & Super Admin",
}

export function canAccessModule(role: UserRole, moduleId: PortalModuleId): boolean {
  return MODULE_ROLE_ACCESS[moduleId]?.includes(role) ?? false
}

export function canAccessInternalRoute(role: UserRole, pathname: string): boolean {
  if (pathname.startsWith("/internal/pengguna")) {
    return role === "super_admin"
  }
  if (pathname.startsWith("/internal/pengaturan")) {
    return role === "super_admin" || role === "admin"
  }
  if (pathname.startsWith("/internal/kepegawaian")) {
    return canAccessModule(role, "kepegawaian")
  }
  if (pathname.startsWith("/internal/sppd/kepegawaian")) {
    return PIMPINAN_ADMIN_ROLES.includes(role)
  }
  if (pathname.startsWith("/internal/sppd")) {
    return canAccessModule(role, "sppd")
  }
  if (pathname.startsWith("/internal/aduan")) {
    return canAccessModule(role, "pengaduan")
  }
  if (pathname.startsWith("/internal/surat/baru")) {
    return role !== "camat" && role !== "petugas"
  }
  if (pathname.startsWith("/internal/surat")) {
    return canAccessModule(role, "pelayanan")
  }
  if (pathname.startsWith("/internal/arsip") || pathname.startsWith("/internal/rekap")) {
    return role !== "staf" && role !== "petugas"
  }
  return true
}

export function getRouteAccessRequirement(pathname: string): string {
  if (pathname.startsWith("/internal/pengguna")) {
    return "Super Admin"
  }
  if (pathname.startsWith("/internal/pengaturan")) {
    return "Admin & Super Admin"
  }
  if (pathname.startsWith("/internal/kepegawaian") || pathname.startsWith("/internal/sppd/kepegawaian")) {
    return "Camat, Sekretaris, Admin, & Super Admin"
  }
  if (pathname.startsWith("/internal/sppd")) {
    return MODULE_ALLOWED_SUMMARY.sppd
  }
  if (pathname.startsWith("/internal/aduan")) {
    return MODULE_ALLOWED_SUMMARY.pengaduan
  }
  if (pathname.startsWith("/internal/surat/baru")) {
    return "Sekretaris, Kasi, Staf, Admin, & Super Admin"
  }
  if (pathname.startsWith("/internal/surat")) {
    return MODULE_ALLOWED_SUMMARY.pelayanan
  }
  if (pathname.startsWith("/internal/arsip") || pathname.startsWith("/internal/rekap")) {
    return "Camat, Sekretaris, Kasi, Admin, & Super Admin"
  }
  return "Pengguna Internal"
}
