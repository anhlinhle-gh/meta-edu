import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

// Temporary in-memory user database for Phase 1 testing
// For production, this will be replaced with Prisma + database
// Password: Meta@2026 (all users same password for testing)
const USERS_DB: Record<string, any> = {
  "admin@metaedu.vn": {
    id: "user_admin",
    email: "admin@metaedu.vn",
    password: "Meta@2026",
    fullName: "Nguyễn Văn Admin",
    phone: "0901000001",
    roleCode: "admin",
    role: { code: "admin", name: "Admin" },
    branch: { id: "branch_hq", name: "Meta Education" },
  },
  "giamdoc@metaedu.vn": {
    id: "user_director",
    email: "giamdoc@metaedu.vn",
    password: "Meta@2026",
    fullName: "Trần Thị Giám Đốc",
    phone: "0901000002",
    roleCode: "director",
    role: { code: "director", name: "Giám đốc" },
    branch: { id: "branch_hq", name: "Meta Education" },
  },
  "quanly@metaedu.vn": {
    id: "user_manager",
    email: "quanly@metaedu.vn",
    password: "Meta@2026",
    fullName: "Lê Văn Quản Lý",
    phone: "0901000003",
    roleCode: "center_manager",
    role: { code: "center_manager", name: "Quản lý trung tâm" },
    branch: { id: "branch_hq", name: "Meta Education" },
  },
  "ketoan@metaedu.vn": {
    id: "user_accountant",
    email: "ketoan@metaedu.vn",
    password: "Meta@2026",
    fullName: "Phạm Thị Kế Toán",
    phone: "0901000004",
    roleCode: "chief_accountant",
    role: { code: "chief_accountant", name: "Kế toán trưởng" },
    branch: { id: "branch_hq", name: "Meta Education" },
  },
  "teacher1@metaedu.vn": {
    id: "user_teacher1",
    email: "teacher1@metaedu.vn",
    password: "Meta@2026",
    fullName: "Ngô Thị Hương Giang",
    phone: "0901000005",
    roleCode: "teacher",
    role: { code: "teacher", name: "Giáo viên" },
    branch: { id: "branch_hq", name: "Meta Education" },
  },
  "teacher2@metaedu.vn": {
    id: "user_teacher2",
    email: "teacher2@metaedu.vn",
    password: "Meta@2026",
    fullName: "Đỗ Văn Tuấn",
    phone: "0901000006",
    roleCode: "teacher",
    role: { code: "teacher", name: "Giáo viên" },
    branch: { id: "branch_hq", name: "Meta Education" },
  },
};

export const { handlers, signIn, signOut, auth } = NextAuth({
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login",
  },
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          console.error("[Auth] Missing credentials");
          return null;
        }

        const email = (credentials.email as string).trim().toLowerCase();
        const password = credentials.password as string;

        const user = USERS_DB[email];
        if (!user) {
          console.error(`[Auth] User not found: ${email}`);
          return null;
        }

        // Direct password comparison (for Phase 1 testing)
        // In production, replace with bcryptjs.compare()
        if (user.password !== password) {
          console.error(`[Auth] Invalid password for: ${email}`);
          return null;
        }

        console.log(`[Auth] ✓ Login successful: ${email} (${user.role.name})`);

        return {
          id: user.id,
          email: user.email,
          name: user.fullName,
          role: user.role.code,
          roleId: "role_" + user.roleCode,
          roleName: user.role.name,
          branchId: user.branch.id,
          branchName: user.branch.name,
          mustChangePassword: false,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = (user as any).role;
        token.roleId = (user as any).roleId;
        token.roleName = (user as any).roleName;
        token.branchId = (user as any).branchId;
        token.branchName = (user as any).branchName;
        token.mustChangePassword = (user as any).mustChangePassword;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        (session.user as any).role = token.role;
        (session.user as any).roleId = token.roleId;
        (session.user as any).roleName = token.roleName;
        (session.user as any).branchId = token.branchId;
        (session.user as any).branchName = token.branchName;
        (session.user as any).mustChangePassword = token.mustChangePassword;
      }
      return session;
    },
  },
});

// Full-access roles in Phase 1
export const FULL_ACCESS_ROLES = ["super_admin", "admin", "director", "center_manager", "chief_accountant"];

export function hasFullAccess(role: string): boolean {
  return FULL_ACCESS_ROLES.includes(role);
}

export function isTeacher(role: string): boolean {
  return role === "teacher";
}
