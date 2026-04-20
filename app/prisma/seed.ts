import { PrismaClient } from "@prisma/client";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding Meta Education database...");

  // ---- ROLES ----
  const roles = await Promise.all([
    prisma.role.upsert({
      where: { code: "super_admin" },
      update: {},
      create: {
        name: "Super Admin",
        code: "super_admin",
        isSystem: true,
        permissions: JSON.stringify({ all: true }),
      },
    }),
    prisma.role.upsert({
      where: { code: "admin" },
      update: {},
      create: {
        name: "Admin",
        code: "admin",
        isSystem: true,
        permissions: JSON.stringify({ all: true }),
      },
    }),
    prisma.role.upsert({
      where: { code: "director" },
      update: {},
      create: {
        name: "Giám đốc",
        code: "director",
        isSystem: true,
        permissions: JSON.stringify({ all: true }),
      },
    }),
    prisma.role.upsert({
      where: { code: "center_manager" },
      update: {},
      create: {
        name: "Quản lý Trung tâm",
        code: "center_manager",
        isSystem: true,
        permissions: JSON.stringify({ all: true }),
      },
    }),
    prisma.role.upsert({
      where: { code: "chief_accountant" },
      update: {},
      create: {
        name: "Kế toán trưởng",
        code: "chief_accountant",
        isSystem: true,
        permissions: JSON.stringify({ all: true }),
      },
    }),
    prisma.role.upsert({
      where: { code: "teacher" },
      update: {},
      create: {
        name: "Giáo viên",
        code: "teacher",
        isSystem: true,
        permissions: JSON.stringify({
          class: ["view_assigned"],
          student: ["view_assigned"],
          attendance: ["view", "mark"],
          assessment: ["view", "input"],
          makeup: ["view_related"],
        }),
      },
    }),
  ]);

  const roleMap = Object.fromEntries(roles.map((r) => [r.code, r.id]));

  // ---- BRANCH ----
  const branch = await prisma.branch.upsert({
    where: { code: "HQ" },
    update: {},
    create: {
      name: "Meta Education - Trụ sở chính",
      code: "HQ",
      address: "TP. Hồ Chí Minh",
      isActive: true,
    },
  });

  // ---- USERS ----
  const defaultPassword = await hash("Meta@2026", 12);

  const users = [
    {
      email: "admin@metaedu.vn",
      fullName: "Nguyễn Văn Admin",
      phone: "0901000001",
      roleCode: "admin",
    },
    {
      email: "giamdoc@metaedu.vn",
      fullName: "Trần Thị Giám Đốc",
      phone: "0901000002",
      roleCode: "director",
    },
    {
      email: "quanly@metaedu.vn",
      fullName: "Lê Văn Quản Lý",
      phone: "0901000003",
      roleCode: "center_manager",
    },
    {
      email: "ketoan@metaedu.vn",
      fullName: "Phạm Thị Kế Toán",
      phone: "0901000004",
      roleCode: "chief_accountant",
    },
    {
      email: "teacher1@metaedu.vn",
      fullName: "Ngô Thị Mai Anh",
      phone: "0912000001",
      roleCode: "teacher",
    },
    {
      email: "teacher2@metaedu.vn",
      fullName: "Hoàng Minh Tuấn",
      phone: "0912000002",
      roleCode: "teacher",
    },
  ];

  for (const u of users) {
    await prisma.user.upsert({
      where: { email: u.email },
      update: {},
      create: {
        email: u.email,
        passwordHash: defaultPassword,
        fullName: u.fullName,
        phone: u.phone,
        roleId: roleMap[u.roleCode],
        branchId: branch.id,
        status: "active",
        mustChangePassword: false,
      },
    });
  }

  // ---- SETTINGS ----
  const settings = [
    // Organization
    { key: "organization.multi_branch_enabled", value: "false", dataType: "boolean", label: "Cho phép nhiều chi nhánh", groupName: "organization" },
    { key: "organization.max_branch_count", value: "1", dataType: "number", label: "Số chi nhánh tối đa", groupName: "organization" },
    { key: "organization.default_timezone", value: "Asia/Ho_Chi_Minh", dataType: "string", label: "Múi giờ mặc định", groupName: "organization" },
    { key: "organization.default_currency", value: "VND", dataType: "string", label: "Đơn vị tiền tệ mặc định", groupName: "organization" },
    // Class
    { key: "class.min_size", value: "5", dataType: "number", label: "Sĩ số tối thiểu mở lớp", groupName: "class" },
    { key: "class.max_size", value: "30", dataType: "number", label: "Sĩ số tối đa", groupName: "class" },
    { key: "class.over_capacity_allowed", value: "false", dataType: "boolean", label: "Cho phép vượt sĩ số", groupName: "class" },
    { key: "class.fixed_course_mode", value: "true", dataType: "boolean", label: "Lớp theo khóa cố định", groupName: "class" },
    // Academic
    { key: "academic.allow_makeup", value: "true", dataType: "boolean", label: "Cho phép học bù", groupName: "academic" },
    { key: "academic.max_makeup_per_student_per_course", value: "3", dataType: "number", label: "Số buổi học bù tối đa / HV / khóa", groupName: "academic" },
    { key: "academic.allow_freeze", value: "false", dataType: "boolean", label: "Cho phép bảo lưu", groupName: "academic" },
    { key: "academic.allow_transfer", value: "true", dataType: "boolean", label: "Cho phép chuyển lớp", groupName: "academic" },
    { key: "academic.allow_cross_branch_transfer", value: "false", dataType: "boolean", label: "Cho phép chuyển chi nhánh", groupName: "academic" },
    { key: "academic.require_transfer_reason", value: "true", dataType: "boolean", label: "Bắt buộc nhập lý do chuyển lớp", groupName: "academic" },
    // Finance
    { key: "finance.full_payment_upfront", value: "true", dataType: "boolean", label: "Thu 100% đầu khóa", groupName: "finance" },
    { key: "finance.allow_installment", value: "false", dataType: "boolean", label: "Cho phép trả góp", groupName: "finance" },
    { key: "finance.allow_reservation", value: "false", dataType: "boolean", label: "Cho phép giữ chỗ", groupName: "finance" },
    { key: "finance.allow_deposit", value: "false", dataType: "boolean", label: "Cho phép thu cọc", groupName: "finance" },
    { key: "finance.allow_refund", value: "true", dataType: "boolean", label: "Cho phép hoàn phí", groupName: "finance" },
    { key: "finance.refund_rule", value: "100% within first 3 actual class sessions; 0% from 4th session onward", dataType: "string", label: "Quy tắc hoàn phí", groupName: "finance" },
    { key: "finance.refund_max_sessions", value: "3", dataType: "number", label: "Số buổi tối đa được hoàn phí", groupName: "finance" },
    { key: "finance.refund_percentage", value: "100", dataType: "number", label: "Phần trăm hoàn phí", groupName: "finance" },
    { key: "finance.refund_method_default", value: "cash", dataType: "string", label: "Phương thức hoàn phí mặc định", groupName: "finance" },
    { key: "finance.refund_reason_required", value: "true", dataType: "boolean", label: "Bắt buộc nhập lý do hoàn", groupName: "finance" },
    { key: "finance.refund_document_required", value: "true", dataType: "boolean", label: "Bắt buộc upload biên bản hoàn", groupName: "finance" },
    // Assessment
    { key: "assessment.raw_score_only", value: "true", dataType: "boolean", label: "Chỉ lưu điểm thô", groupName: "assessment" },
    { key: "assessment.score_types", value: "entry,midterm,final", dataType: "string", label: "Các loại điểm", groupName: "assessment" },
    { key: "assessment.auto_final_grade", value: "false", dataType: "boolean", label: "Tự động tính điểm tổng kết", groupName: "assessment" },
    // Audit
    { key: "audit.enable_finance_log", value: "true", dataType: "boolean", label: "Ghi log tài chính", groupName: "audit" },
    { key: "audit.enable_settings_log", value: "true", dataType: "boolean", label: "Ghi log thay đổi settings", groupName: "audit" },
    { key: "audit.enable_class_operation_log", value: "true", dataType: "boolean", label: "Ghi log thao tác lớp học", groupName: "audit" },
  ];

  for (const s of settings) {
    await prisma.setting.upsert({
      where: { key: s.key },
      update: {},
      create: {
        key: s.key,
        value: s.value,
        dataType: s.dataType,
        label: s.label,
        groupName: s.groupName,
        scope: "global",
      },
    });
  }

  // ---- COURSES ----
  const ielts = await prisma.course.upsert({
    where: { id: "course_ielts" },
    update: {},
    create: {
      id: "course_ielts",
      name: "IELTS",
      description: "Chương trình luyện thi IELTS các cấp độ",
      type: "IELTS",
      totalSessions: 60,
      isActive: true,
    },
  });

  const teens = await prisma.course.upsert({
    where: { id: "course_teens" },
    update: {},
    create: {
      id: "course_teens",
      name: "Teens English",
      description: "Chương trình tiếng Anh dành cho học sinh",
      type: "Teens",
      totalSessions: 48,
      isActive: true,
    },
  });

  // ---- LEVELS ----
  const ieltsLevels = [
    { name: "IELTS Foundation (3.0-4.0)", order: 1 },
    { name: "IELTS Intermediate (4.0-5.0)", order: 2 },
    { name: "IELTS Upper (5.0-6.0)", order: 3 },
    { name: "IELTS Advanced (6.0-7.0)", order: 4 },
    { name: "IELTS Master (7.0+)", order: 5 },
  ];

  const teensLevels = [
    { name: "Teens Starter", order: 1 },
    { name: "Teens Elementary", order: 2 },
    { name: "Teens Pre-Intermediate", order: 3 },
    { name: "Teens Intermediate", order: 4 },
  ];

  const createdLevels: { id: string; name: string; courseId: string }[] = [];

  for (const lvl of ieltsLevels) {
    const l = await prisma.level.create({
      data: {
        courseId: ielts.id,
        name: lvl.name,
        displayOrder: lvl.order,
      },
    });
    createdLevels.push(l);
  }

  for (const lvl of teensLevels) {
    const l = await prisma.level.create({
      data: {
        courseId: teens.id,
        name: lvl.name,
        displayOrder: lvl.order,
      },
    });
    createdLevels.push(l);
  }

  // ---- STUDENTS (sample) ----
  const students = [
    { fullName: "Nguyễn Thị Hồng Nhung", email: "nhung.nguyen@gmail.com", phone: "0931000001", dob: new Date("2005-03-15"), gender: "female", school: "THPT Nguyễn Thị Minh Khai" },
    { fullName: "Trần Quốc Bảo", email: "bao.tran@gmail.com", phone: "0931000002", dob: new Date("2004-07-22"), gender: "male", school: "THPT Lê Quý Đôn" },
    { fullName: "Lê Minh Anh", email: "minhanh.le@gmail.com", phone: "0931000003", dob: new Date("2003-11-08"), gender: "female", school: "ĐH Bách Khoa" },
    { fullName: "Phạm Đức Huy", email: "huy.pham@gmail.com", phone: "0931000004", dob: new Date("2006-01-20"), gender: "male", school: "THPT Trần Đại Nghĩa" },
    { fullName: "Võ Thị Thanh Trúc", email: "truc.vo@gmail.com", phone: "0931000005", dob: new Date("2005-09-12"), gender: "female", school: "THPT Marie Curie" },
    { fullName: "Đặng Hoàng Long", email: "long.dang@gmail.com", phone: "0931000006", dob: new Date("2000-04-30"), gender: "male", school: null },
    { fullName: "Bùi Thị Ngọc Mai", email: "mai.bui@gmail.com", phone: "0931000007", dob: new Date("2005-12-05"), gender: "female", school: "THPT Gia Định" },
    { fullName: "Huỳnh Minh Khôi", email: "khoi.huynh@gmail.com", phone: "0931000008", dob: new Date("2004-06-18"), gender: "male", school: "THPT Bùi Thị Xuân" },
  ];

  const createdStudents = [];
  for (const s of students) {
    const student = await prisma.student.create({ data: { ...s, status: "active" } });
    createdStudents.push(student);
  }

  // ---- GUARDIANS (for students under 18) ----
  const guardians = [
    { studentIndex: 0, fullName: "Nguyễn Văn Hùng", phone: "0901100001", cccd: "079090001234", relationship: "father" },
    { studentIndex: 1, fullName: "Trần Thị Lan", phone: "0901100002", cccd: "079090005678", relationship: "mother" },
    { studentIndex: 3, fullName: "Phạm Văn Thắng", phone: "0901100004", cccd: "079090009012", relationship: "father" },
    { studentIndex: 4, fullName: "Võ Thị Bích", phone: "0901100005", cccd: "079090003456", relationship: "mother" },
    { studentIndex: 6, fullName: "Bùi Văn Tùng", phone: "0901100007", cccd: "079090007890", relationship: "father" },
    { studentIndex: 7, fullName: "Huỳnh Thị Hoa", phone: "0901100008", cccd: "079090002345", relationship: "mother" },
  ];

  for (const g of guardians) {
    await prisma.guardian.create({
      data: {
        studentId: createdStudents[g.studentIndex].id,
        fullName: g.fullName,
        phone: g.phone,
        cccd: g.cccd,
        relationship: g.relationship,
      },
    });
  }

  // ---- Get teachers ----
  const teacher1 = await prisma.user.findUnique({ where: { email: "teacher1@metaedu.vn" } });
  const teacher2 = await prisma.user.findUnique({ where: { email: "teacher2@metaedu.vn" } });

  // ---- CLASSES ----
  const classes = [
    {
      courseId: ielts.id,
      levelId: createdLevels[0].id, // IELTS Foundation
      teacherId: teacher1!.id,
      branchId: branch.id,
      name: "IELTS Foundation - Sáng T2/T4/T6",
      code: "IELTS-FD-2604-01",
      status: "in_progress",
      maxStudents: 20,
      schedule: "T2, T4, T6 | 8:00 - 10:00",
      room: "Phòng 101",
      startDate: new Date("2026-04-01"),
      endDate: new Date("2026-07-01"),
    },
    {
      courseId: ielts.id,
      levelId: createdLevels[1].id, // IELTS Intermediate
      teacherId: teacher2!.id,
      branchId: branch.id,
      name: "IELTS Intermediate - Tối T3/T5/T7",
      code: "IELTS-IT-2604-01",
      status: "in_progress",
      maxStudents: 15,
      schedule: "T3, T5, T7 | 18:30 - 20:30",
      room: "Phòng 201",
      startDate: new Date("2026-04-05"),
      endDate: new Date("2026-07-15"),
    },
    {
      courseId: teens.id,
      levelId: createdLevels[5].id, // Teens Starter
      teacherId: teacher1!.id,
      branchId: branch.id,
      name: "Teens Starter - Chiều T2/T4",
      code: "TEEN-ST-2604-01",
      status: "open_for_enrollment",
      maxStudents: 25,
      schedule: "T2, T4 | 15:00 - 17:00",
      room: "Phòng 102",
      startDate: new Date("2026-05-01"),
      endDate: new Date("2026-08-01"),
    },
    {
      courseId: teens.id,
      levelId: createdLevels[6].id, // Teens Elementary
      teacherId: teacher2!.id,
      branchId: branch.id,
      name: "Teens Elementary - Cuối tuần",
      code: "TEEN-EL-2604-01",
      status: "draft",
      maxStudents: 20,
      schedule: "T7, CN | 9:00 - 11:00",
      room: "Phòng 301",
      startDate: new Date("2026-06-01"),
      endDate: new Date("2026-09-01"),
    },
  ];

  const createdClasses = [];
  for (const c of classes) {
    const cls = await prisma.class.create({ data: c });
    createdClasses.push(cls);
  }

  // ---- CLASS SESSIONS for active classes ----
  for (const cls of createdClasses.filter((c) => c.status === "in_progress")) {
    for (let i = 1; i <= 10; i++) {
      const sessionDate = new Date(cls.startDate!);
      sessionDate.setDate(sessionDate.getDate() + (i - 1) * 2);
      await prisma.classSession.create({
        data: {
          classId: cls.id,
          sessionNumber: i,
          date: sessionDate,
          startTime: cls.schedule?.split("|")[1]?.trim().split("-")[0]?.trim() || "08:00",
          endTime: cls.schedule?.split("|")[1]?.trim().split("-")[1]?.trim() || "10:00",
          status: i <= 5 ? "completed" : "scheduled",
        },
      });
    }
  }

  // ---- ENROLLMENTS & ATTENDANCE sample ----
  // Enroll students in class 1 (IELTS Foundation)
  const enrollments = [
    { studentIndex: 0, classIndex: 0 },
    { studentIndex: 1, classIndex: 0 },
    { studentIndex: 2, classIndex: 0 },
    { studentIndex: 5, classIndex: 0 },
    { studentIndex: 3, classIndex: 1 },
    { studentIndex: 4, classIndex: 1 },
    { studentIndex: 7, classIndex: 1 },
  ];

  for (const e of enrollments) {
    await prisma.enrollment.create({
      data: {
        studentId: createdStudents[e.studentIndex].id,
        classId: createdClasses[e.classIndex].id,
        status: "studying",
        feeAmount: 8500000,
        paymentStatus: "paid",
        enrolledAt: new Date("2026-03-20"),
      },
    });
  }

  console.log("✅ Seed data loaded successfully!");
  console.log("📧 Default login: admin@metaedu.vn / Meta@2026");
  console.log("📧 All accounts use password: Meta@2026");
}

main()
  .catch((e) => {
    console.error("❌ Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
