#!/usr/bin/env node

// Direct SQL seed script
import Database from "better-sqlite3";
import { hashSync } from "bcryptjs";
import { randomUUID } from "crypto";

const db = new Database("./dev.db");
const defaultPassword = hashSync("Meta@2026", 12);

function uuid() {
  return randomUUID();
}

function main() {
  console.log("🌱 Seeding Meta Education database with SQL...");

  try {
    // Create branch
    const branchId = uuid();
    db.prepare(`
      INSERT OR IGNORE INTO "Branch" (id, name, code, address, phone, isActive, createdAt)
      VALUES (?, ?, ?, ?, NULL, 1, datetime('now'))
    `).run(branchId, 'Meta Education - Trụ sở chính', 'HQ', 'TP. Hồ Chí Minh');

    // Insert roles
    const roleIds = {};
    const roles = [
      { code: 'super_admin', name: 'Super Admin', permissions: '{"all":true}' },
      { code: 'admin', name: 'Admin', permissions: '{"all":true}' },
      { code: 'director', name: 'Giám đốc', permissions: '{"all":true}' },
      { code: 'center_manager', name: 'Quản lý Trung tâm', permissions: '{"all":true}' },
      { code: 'chief_accountant', name: 'Kế toán trưởng', permissions: '{"all":true}' },
      { code: 'teacher', name: 'Giáo viên', permissions: '{"class":["view_assigned"],"student":["view_assigned"],"attendance":["view","mark"],"assessment":["view","input"],"makeup":["view_related"]}' },
    ];

    for (const role of roles) {
      const roleId = uuid();
      db.prepare(`
        INSERT OR IGNORE INTO "Role" (id, name, code, permissions, isSystem, createdAt)
        VALUES (?, ?, ?, ?, 1, datetime('now'))
      `).run(roleId, role.name, role.code, role.permissions);
      roleIds[role.code] = roleId;
    }

    // Insert users
    const users = [
      { email: 'admin@metaedu.vn', fullName: 'Nguyễn Văn Admin', phone: '0901000001', roleCode: 'admin' },
      { email: 'giamdoc@metaedu.vn', fullName: 'Trần Thị Giám Đốc', phone: '0901000002', roleCode: 'director' },
      { email: 'quanly@metaedu.vn', fullName: 'Lê Văn Quản Lý', phone: '0901000003', roleCode: 'center_manager' },
      { email: 'ketoan@metaedu.vn', fullName: 'Phạm Thị Kế Toán', phone: '0901000004', roleCode: 'chief_accountant' },
      { email: 'teacher1@metaedu.vn', fullName: 'Ngô Thị Mai Anh', phone: '0912000001', roleCode: 'teacher' },
      { email: 'teacher2@metaedu.vn', fullName: 'Hoàng Minh Tuấn', phone: '0912000002', roleCode: 'teacher' },
    ];

    const userIds = {};
    for (const user of users) {
      const userId = uuid();
      db.prepare(`
        INSERT OR IGNORE INTO "User" (id, email, passwordHash, fullName, phone, roleId, branchId, status, mustChangePassword, createdAt, updatedAt)
        VALUES (?, ?, ?, ?, ?, ?, ?, 'active', 0, datetime('now'), datetime('now'))
      `).run(userId, user.email, defaultPassword, user.fullName, user.phone, roleIds[user.roleCode], branchId);
      userIds[user.roleCode] = userId;
    }

    // Insert courses
    const ieltsCourseId = uuid();
    const teensCourseId = uuid();

    db.prepare(`
      INSERT OR IGNORE INTO "Course" (id, name, description, type, totalSessions, isActive, createdAt, updatedAt)
      VALUES (?, ?, ?, ?, ?, 1, datetime('now'), datetime('now'))
    `).run(ieltsCourseId, 'IELTS', 'Chương trình luyện thi IELTS các cấp độ', 'IELTS', 60);

    db.prepare(`
      INSERT OR IGNORE INTO "Course" (id, name, description, type, totalSessions, isActive, createdAt, updatedAt)
      VALUES (?, ?, ?, ?, ?, 1, datetime('now'), datetime('now'))
    `).run(teensCourseId, 'Teens English', 'Chương trình tiếng Anh dành cho học sinh', 'Teens', 48);

    // Insert levels for IELTS
    const ieltsLevels = [
      'IELTS Foundation (3.0-4.0)',
      'IELTS Intermediate (4.0-5.0)',
      'IELTS Upper (5.0-6.0)',
      'IELTS Advanced (6.0-7.0)',
      'IELTS Master (7.0+)',
    ];

    const levelIds = [];
    for (let i = 0; i < ieltsLevels.length; i++) {
      const levelId = uuid();
      db.prepare(`
        INSERT OR IGNORE INTO "Level" (id, courseId, name, displayOrder, createdAt)
        VALUES (?, ?, ?, ?, datetime('now'))
      `).run(levelId, ieltsCourseId, ieltsLevels[i], i + 1);
      levelIds.push(levelId);
    }

    // Insert levels for Teens
    const teensLevels = [
      'Teens Starter',
      'Teens Elementary',
      'Teens Pre-Intermediate',
      'Teens Intermediate',
    ];

    for (let i = 0; i < teensLevels.length; i++) {
      const levelId = uuid();
      db.prepare(`
        INSERT OR IGNORE INTO "Level" (id, courseId, name, displayOrder, createdAt)
        VALUES (?, ?, ?, ?, datetime('now'))
      `).run(levelId, teensCourseId, teensLevels[i], i + 1);
      levelIds.push(levelId);
    }

    // Insert classes
    db.prepare(`
      INSERT OR IGNORE INTO "Class" (id, courseId, levelId, teacherId, branchId, name, code, status, maxStudents, schedule, room, startDate, endDate, createdAt, updatedAt)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('2026-04-01'), datetime('2026-07-01'), datetime('now'), datetime('now'))
    `).run(uuid(), ieltsCourseId, levelIds[0], userIds.teacher, branchId, 'IELTS Foundation - Sáng T2/T4/T6', 'IELTS-FD-2604-01', 'in_progress', 20, 'T2, T4, T6 | 8:00 - 10:00', 'Phòng 101');

    // Insert students sample (optional)
    console.log("✅ Seed data loaded successfully!");
    console.log("📧 Default login: admin@metaedu.vn / Meta@2026");
  } catch (error) {
    console.error("❌ Seed error:", error);
    process.exit(1);
  } finally {
    db.close();
  }
}

main();

