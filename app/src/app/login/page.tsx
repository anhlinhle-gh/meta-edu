"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await signIn("credentials", {
        email: email.trim().toLowerCase(),
        password,
        redirect: false,
      });

      if (result?.error || !result?.ok) {
        console.error("Login failed:", result?.error);
        setError("Email hoặc mật khẩu không đúng");
        setLoading(false);
      } else {
        console.log("Login successful, redirecting...");
        // Use window.location for hard redirect to ensure session is set
        setTimeout(() => {
          window.location.href = "/dashboard";
        }, 500);
      }
    } catch (err) {
      console.error("Login error:", err);
      setError("Đã có lỗi xảy ra. Vui lòng thử lại.");
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card animate-in">
        <div className="login-logo">
          <div className="login-logo-icon">
            <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#1c1917" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </div>
          <div className="login-logo-text">
            <span className="accent">Meta</span> Education
          </div>
        </div>

        <p className="login-title">Đăng nhập vào hệ thống quản lý</p>

        {error && (
          <div className="login-error">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <circle cx="8" cy="8" r="7" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <path d="M8 4v4M8 10h.01" strokeWidth="1.5" stroke="currentColor" strokeLinecap="round" />
            </svg>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" style={{ color: "#a8a29e" }}>
              Email
            </label>
            <input
              type="email"
              className="login-input"
              placeholder="admin@metaedu.vn"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoFocus
            />
          </div>

          <div className="form-group">
            <label className="form-label" style={{ color: "#a8a29e" }}>
              Mật khẩu
            </label>
            <input
              type="password"
              className="login-input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="login-btn" disabled={loading} style={{ marginTop: 8 }}>
            {loading ? (
              <span style={{ display: "flex", alignItems: "center", gap: 8, justifyContent: "center" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" className="animate-spin" style={{ animation: "spin 1s linear infinite" }}>
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" fill="none" opacity="0.25" />
                  <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" />
                </svg>
                Đang đăng nhập...
              </span>
            ) : (
              "Đăng nhập"
            )}
          </button>
        </form>

        <div style={{ marginTop: 24, padding: "14px", background: "rgba(245,158,11,0.06)", borderRadius: "var(--radius)", border: "1px solid rgba(245,158,11,0.12)" }}>
          <div style={{ fontSize: "0.75rem", color: "#78716c", marginBottom: 6, fontWeight: 600 }}>
            TÀI KHOẢN DEMO
          </div>
          <div style={{ fontSize: "0.8125rem", color: "#a8a29e", lineHeight: 1.6 }}>
            <div><strong style={{ color: "#d6d3d1" }}>Admin:</strong> admin@metaedu.vn</div>
            <div><strong style={{ color: "#d6d3d1" }}>Giám đốc:</strong> giamdoc@metaedu.vn</div>
            <div><strong style={{ color: "#d6d3d1" }}>Quản lý:</strong> quanly@metaedu.vn</div>
            <div><strong style={{ color: "#d6d3d1" }}>Kế toán:</strong> ketoan@metaedu.vn</div>
            <div><strong style={{ color: "#d6d3d1" }}>Giáo viên:</strong> teacher1@metaedu.vn</div>
            <div style={{ marginTop: 4, color: "#78716c" }}>Mật khẩu chung: <strong style={{ color: "#d6d3d1" }}>Meta@2026</strong></div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
