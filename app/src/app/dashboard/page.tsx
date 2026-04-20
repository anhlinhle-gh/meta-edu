"use client";

import { useSession } from "next-auth/react";

export default function DashboardPage() {
  const { data: session } = useSession();

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p className="text-muted">Chào mừng trở lại, {session?.user?.name}</p>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <div className="card-icon students">📚</div>
          <div className="card-content">
            <div className="card-value">--</div>
            <div className="card-label">Học viên đang học</div>
          </div>
        </div>

        <div className="dashboard-card">
          <div className="card-icon classes">🎓</div>
          <div className="card-content">
            <div className="card-value">--</div>
            <div className="card-label">Lớp đang mở</div>
          </div>
        </div>

        <div className="dashboard-card">
          <div className="card-icon courses">💼</div>
          <div className="card-content">
            <div className="card-value">--</div>
            <div className="card-label">Tỷ lệ lấp đầy</div>
          </div>
        </div>

        <div className="dashboard-card">
          <div className="card-icon revenue">💰</div>
          <div className="card-content">
            <div className="card-value">--</div>
            <div className="card-label">Doanh thu tháng</div>
          </div>
        </div>
      </div>

      <div className="dashboard-section">
        <h2>Module quản lý</h2>
        <div className="modules-grid">
          <div className="module-item">
            <div className="module-icon">👥</div>
            <div className="module-name">Quản lý học viên</div>
          </div>
          <div className="module-item">
            <div className="module-icon">📅</div>
            <div className="module-name">Quản lý lớp học</div>
          </div>
          <div className="module-item">
            <div className="module-icon">✍️</div>
            <div className="module-name">Điểm danh</div>
          </div>
          <div className="module-item">
            <div className="module-icon">📊</div>
            <div className="module-name">Báo cáo</div>
          </div>
          <div className="module-item">
            <div className="module-icon">⚙️</div>
            <div className="module-name">Cấu hình hệ thống</div>
          </div>
          <div className="module-item">
            <div className="module-icon">💳</div>
            <div className="module-name">Quản lý tài chính</div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .dashboard-container {
          padding: 24px;
          max-width: 1400px;
          margin: 0 auto;
        }

        .dashboard-header {
          margin-bottom: 32px;
        }

        .dashboard-header h1 {
          font-size: 28px;
          font-weight: 600;
          margin-bottom: 4px;
          color: #1c1917;
        }

        .text-muted {
          color: #a8a29e;
          font-size: 14px;
        }

        .dashboard-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 16px;
          margin-bottom: 32px;
        }

        .dashboard-card {
          background: white;
          border: 1px solid #e7e5e4;
          border-radius: 8px;
          padding: 20px;
          display: flex;
          align-items: center;
          gap: 16px;
          transition: all 0.3s ease;
        }

        .dashboard-card:hover {
          border-color: #d6d3d1;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
        }

        .card-icon {
          font-size: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .card-content {
          flex: 1;
        }

        .card-value {
          font-size: 24px;
          font-weight: 600;
          color: #1c1917;
        }

        .card-label {
          font-size: 12px;
          color: #a8a29e;
          margin-top: 4px;
        }

        .dashboard-section {
          margin-top: 40px;
        }

        .dashboard-section h2 {
          font-size: 18px;
          font-weight: 600;
          margin-bottom: 16px;
          color: #1c1917;
        }

        .modules-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
          gap: 16px;
        }

        .module-item {
          background: white;
          border: 1px solid #e7e5e4;
          border-radius: 8px;
          padding: 20px;
          text-align: center;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .module-item:hover {
          border-color: #d6d3d1;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
          transform: translateY(-2px);
        }

        .module-icon {
          font-size: 32px;
          margin-bottom: 12px;
        }

        .module-name {
          font-size: 13px;
          font-weight: 500;
          color: #1c1917;
        }
      `}</style>
    </div>
  );
}
