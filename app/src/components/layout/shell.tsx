"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { useState } from "react";
import { getInitials, ROLE_LABELS } from "@/lib/utils";

interface NavItem {
  path: string;
  label: string;
  icon: React.ReactNode;
}

interface NavSection {
  title: string;
  items: NavItem[];
  roles?: string[];
}

const IconDashboard = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
);
const IconUsers = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
);
const IconBook = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>
);
const IconSchool = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 1.1 2.7 3 6 3s6-1.9 6-3v-5"/></svg>
);
const IconStudent = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
);
const IconClipboard = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M9 14l2 2 4-4"/></svg>
);
const IconSettings = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>
);
const IconAudit = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
);
const IconLogout = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
);

function getNavSections(role: string): NavSection[] {
  const fullAccess = ["super_admin", "admin", "director", "center_manager", "chief_accountant"].includes(role);

  const sections: NavSection[] = [
    {
      title: "Chính",
      items: [
        { path: "/dashboard", label: "Tổng quan", icon: <IconDashboard /> },
      ],
    },
    {
      title: "Học thuật",
      items: [
        ...(fullAccess ? [{ path: "/dashboard/courses", label: "Khóa học", icon: <IconBook /> }] : []),
        { path: "/dashboard/classes", label: "Lớp học", icon: <IconSchool /> },
        ...(fullAccess ? [{ path: "/dashboard/students", label: "Học viên", icon: <IconStudent /> }] : []),
      ],
    },
  ];

  if (fullAccess) {
    sections.push({
      title: "Vận hành",
      items: [
        { path: "/dashboard/enrollment", label: "Ghi danh", icon: <IconClipboard /> },
        { path: "/dashboard/attendance", label: "Điểm danh", icon: <IconClipboard /> },
      ],
    });

    sections.push({
      title: "Quản trị",
      items: [
        { path: "/dashboard/users", label: "Người dùng", icon: <IconUsers /> },
        { path: "/dashboard/settings", label: "Cài đặt hệ thống", icon: <IconSettings /> },
        { path: "/dashboard/audit-log", label: "Nhật ký hoạt động", icon: <IconAudit /> },
      ],
    });
  }

  return sections;
}

export function Sidebar() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);

  if (!session?.user) return null;

  const user = session.user as any;
  const role = user.role || "teacher";
  const sections = getNavSections(role);
  const initials = getInitials(user.name || "U");

  return (
    <>
      {/* Mobile toggle */}
      <button
        className="btn btn-ghost btn-icon btn-sm"
        onClick={() => setMobileOpen(true)}
        style={{
          position: "fixed",
          top: 16,
          left: 16,
          zIndex: 45,
          display: "none",
        }}
        id="mobile-sidebar-toggle"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </button>

      {/* Overlay */}
      {mobileOpen && (
        <div className="sidebar-overlay active" onClick={() => setMobileOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`sidebar ${mobileOpen ? "open" : ""}`}>
        <div className="sidebar-brand">
          <div style={{
            width: 32,
            height: 32,
            borderRadius: 8,
            background: "linear-gradient(135deg, #fcd34d, #f59e0b)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#1c1917" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </div>
          <span>
            <span className="brand-accent">Meta</span> Education
          </span>
        </div>

        <nav className="sidebar-nav">
          {sections.map((section, si) => (
            <div className="sidebar-section" key={si}>
              <div className="sidebar-section-title">{section.title}</div>
              {section.items.map((item) => {
                const isActive = pathname === item.path || (item.path !== "/dashboard" && pathname?.startsWith(item.path));
                return (
                  <Link
                    href={item.path}
                    key={item.path}
                    className={`sidebar-link ${isActive ? "active" : ""}`}
                    onClick={() => setMobileOpen(false)}
                  >
                    <span className="icon">{item.icon}</span>
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-user">
            <div className="avatar avatar-sm">{initials}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: "0.8125rem", fontWeight: 600, color: "#e7e5e4", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                {user.name}
              </div>
              <div style={{ fontSize: "0.6875rem", color: "#78716c" }}>
                {ROLE_LABELS[role] || role}
              </div>
            </div>
            <button
              onClick={() => signOut({ callbackUrl: "/login" })}
              className="btn btn-ghost btn-icon btn-sm"
              title="Đăng xuất"
              style={{ color: "#78716c" }}
            >
              <IconLogout />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}

interface TopbarProps {
  title: string;
  breadcrumbs?: { label: string; href?: string }[];
  actions?: React.ReactNode;
}

export function Topbar({ title, breadcrumbs, actions }: TopbarProps) {
  return (
    <header className="topbar">
      <div>
        {breadcrumbs && breadcrumbs.length > 0 && (
          <div className="topbar-breadcrumb">
            {breadcrumbs.map((b, i) => (
              <span key={i}>
                {b.href ? (
                  <Link href={b.href} style={{ color: "inherit", textDecoration: "none" }}>
                    {b.label}
                  </Link>
                ) : (
                  <span style={{ color: "var(--foreground)" }}>{b.label}</span>
                )}
                {i < breadcrumbs.length - 1 && <span style={{ margin: "0 4px" }}>/</span>}
              </span>
            ))}
          </div>
        )}
        <div className="topbar-title">{title}</div>
      </div>
      {actions && <div className="topbar-actions">{actions}</div>}
    </header>
  );
}
