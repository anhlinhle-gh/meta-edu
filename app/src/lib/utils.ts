import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: Date | string | null): string {
  if (!date) return "";
  const d = new Date(date);
  return d.toLocaleDateString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

export function formatDateTime(date: Date | string | null): string {
  if (!date) return "";
  const d = new Date(date);
  return d.toLocaleString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
  }).format(amount);
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export const CLASS_STATUS_MAP: Record<string, { label: string; color: string }> = {
  draft: { label: "Nháp", color: "bg-slate-100 text-slate-700" },
  open_for_enrollment: { label: "Mở ghi danh", color: "bg-blue-100 text-blue-700" },
  confirmed: { label: "Đã xác nhận", color: "bg-emerald-100 text-emerald-700" },
  in_progress: { label: "Đang học", color: "bg-amber-100 text-amber-700" },
  completed: { label: "Hoàn thành", color: "bg-green-100 text-green-700" },
  cancelled: { label: "Đã huỷ", color: "bg-red-100 text-red-700" },
};

export const ENROLLMENT_STATUS_MAP: Record<string, { label: string; color: string }> = {
  enrolled: { label: "Đã ghi danh", color: "bg-blue-100 text-blue-700" },
  studying: { label: "Đang học", color: "bg-emerald-100 text-emerald-700" },
  transferred: { label: "Đã chuyển lớp", color: "bg-amber-100 text-amber-700" },
  withdrawn_refunded: { label: "Đã hoàn phí", color: "bg-orange-100 text-orange-700" },
  withdrawn_no_refund: { label: "Nghỉ ko hoàn", color: "bg-red-100 text-red-700" },
  completed: { label: "Hoàn thành", color: "bg-green-100 text-green-700" },
};

export const MAKEUP_STATUS_MAP: Record<string, { label: string; color: string }> = {
  submitted: { label: "Chờ duyệt", color: "bg-blue-100 text-blue-700" },
  approved: { label: "Đã duyệt", color: "bg-emerald-100 text-emerald-700" },
  rejected: { label: "Từ chối", color: "bg-red-100 text-red-700" },
  scheduled: { label: "Đã xếp lịch", color: "bg-amber-100 text-amber-700" },
  attended: { label: "Đã học bù", color: "bg-green-100 text-green-700" },
  expired: { label: "Hết hạn", color: "bg-slate-100 text-slate-700" },
  cancelled: { label: "Đã huỷ", color: "bg-slate-100 text-slate-700" },
};

export const REFUND_STATUS_MAP: Record<string, { label: string; color: string }> = {
  submitted: { label: "Chờ duyệt", color: "bg-blue-100 text-blue-700" },
  approved: { label: "Đã duyệt", color: "bg-emerald-100 text-emerald-700" },
  rejected: { label: "Từ chối", color: "bg-red-100 text-red-700" },
  paid: { label: "Đã hoàn", color: "bg-green-100 text-green-700" },
  cancelled: { label: "Đã huỷ", color: "bg-slate-100 text-slate-700" },
};

export const ROLE_LABELS: Record<string, string> = {
  super_admin: "Super Admin",
  admin: "Admin",
  director: "Giám đốc",
  center_manager: "Quản lý Trung tâm",
  chief_accountant: "Kế toán trưởng",
  teacher: "Giáo viên",
};
