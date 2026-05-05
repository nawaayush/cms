import {
  mysqlTable,
  mysqlEnum,
  serial,
  varchar,
  text,
  timestamp,
  bigint,
  int,
  date,
  boolean,
  decimal,
  time,
} from "drizzle-orm/mysql-core";

// ─── Users (OAuth + roles) ──────────────────────────────────────────
export const users = mysqlTable("users", {
  id: serial("id").primaryKey(),
  unionId: varchar("unionId", { length: 255 }).notNull().unique(),
  name: varchar("name", { length: 255 }),
  email: varchar("email", { length: 320 }),
  avatar: text("avatar"),
  role: mysqlEnum("role", ["user", "admin", "faculty"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().notNull().$onUpdate(() => new Date()),
  lastSignInAt: timestamp("lastSignInAt").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// ─── Students ───────────────────────────────────────────────────────
export const students = mysqlTable("students", {
  id: serial("id").primaryKey(),
  userId: bigint("userId", { mode: "number", unsigned: true }).notNull().unique(),
  rollNo: varchar("rollNo", { length: 50 }).notNull().unique(),
  enrollmentNo: varchar("enrollmentNo", { length: 50 }).notNull().unique(),
  year: mysqlEnum("year", ["1", "2", "3", "4"]).notNull(),
  branch: mysqlEnum("branch", ["CSE", "IT", "ECE", "ME", "CE", "EE"]).notNull(),
  section: varchar("section", { length: 10 }).default("A").notNull(),
  phone: varchar("phone", { length: 20 }),
  address: text("address"),
  guardianName: varchar("guardianName", { length: 255 }),
  guardianPhone: varchar("guardianPhone", { length: 20 }),
  bloodGroup: varchar("bloodGroup", { length: 10 }),
  dateOfBirth: date("dateOfBirth"),
  admissionDate: date("admissionDate"),
  status: mysqlEnum("status", ["active", "inactive", "suspended", "graduated"]).default("active").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().notNull().$onUpdate(() => new Date()),
});

export type Student = typeof students.$inferSelect;
export type InsertStudent = typeof students.$inferInsert;

// ─── Faculty ────────────────────────────────────────────────────────
export const faculty = mysqlTable("faculty", {
  id: serial("id").primaryKey(),
  userId: bigint("userId", { mode: "number", unsigned: true }).notNull().unique(),
  employeeId: varchar("employeeId", { length: 50 }).notNull().unique(),
  department: mysqlEnum("department", ["CSE", "IT", "ECE", "ME", "CE", "EE", "ADMIN"]).notNull(),
  designation: mysqlEnum("designation", ["Professor", "Associate Professor", "Assistant Professor", "Lecturer", "HOD", "Principal"]).notNull(),
  qualification: varchar("qualification", { length: 255 }),
  specialization: varchar("specialization", { length: 255 }),
  experience: int("experience"),
  phone: varchar("phone", { length: 20 }),
  joiningDate: date("joiningDate"),
  status: mysqlEnum("status", ["active", "inactive", "on_leave", "retired"]).default("active").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().notNull().$onUpdate(() => new Date()),
});

export type Faculty = typeof faculty.$inferSelect;
export type InsertFaculty = typeof faculty.$inferInsert;

// ─── Courses ────────────────────────────────────────────────────────
export const courses = mysqlTable("courses", {
  id: serial("id").primaryKey(),
  code: varchar("code", { length: 50 }).notNull().unique(),
  name: varchar("name", { length: 255 }).notNull(),
  branch: mysqlEnum("branch", ["CSE", "IT", "ECE", "ME", "CE", "EE"]).notNull(),
  year: mysqlEnum("year", ["1", "2", "3", "4"]).notNull(),
  semester: mysqlEnum("semester", ["1", "2", "3", "4", "5", "6", "7", "8"]).notNull(),
  credits: int("credits").notNull(),
  type: mysqlEnum("type", ["theory", "practical", "elective"]).notNull(),
  description: text("description"),
  facultyId: bigint("facultyId", { mode: "number", unsigned: true }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().notNull().$onUpdate(() => new Date()),
});

export type Course = typeof courses.$inferSelect;
export type InsertCourse = typeof courses.$inferInsert;

// ─── Enrollments ────────────────────────────────────────────────────
export const enrollments = mysqlTable("enrollments", {
  id: serial("id").primaryKey(),
  studentId: bigint("studentId", { mode: "number", unsigned: true }).notNull(),
  courseId: bigint("courseId", { mode: "number", unsigned: true }).notNull(),
  semester: mysqlEnum("semester", ["1", "2", "3", "4", "5", "6", "7", "8"]).notNull(),
  academicYear: varchar("academicYear", { length: 20 }).notNull(),
  status: mysqlEnum("status", ["enrolled", "dropped", "completed"]).default("enrolled").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Enrollment = typeof enrollments.$inferSelect;
export type InsertEnrollment = typeof enrollments.$inferInsert;

// ─── Attendance ─────────────────────────────────────────────────────
export const attendance = mysqlTable("attendance", {
  id: serial("id").primaryKey(),
  studentId: bigint("studentId", { mode: "number", unsigned: true }).notNull(),
  courseId: bigint("courseId", { mode: "number", unsigned: true }).notNull(),
  date: date("date").notNull(),
  status: mysqlEnum("status", ["present", "absent", "late", "excused"]).notNull(),
  markedBy: bigint("markedBy", { mode: "number", unsigned: true }),
  remarks: varchar("remarks", { length: 255 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Attendance = typeof attendance.$inferSelect;
export type InsertAttendance = typeof attendance.$inferInsert;

// ─── Grades ─────────────────────────────────────────────────────────
export const grades = mysqlTable("grades", {
  id: serial("id").primaryKey(),
  studentId: bigint("studentId", { mode: "number", unsigned: true }).notNull(),
  courseId: bigint("courseId", { mode: "number", unsigned: true }).notNull(),
  semester: mysqlEnum("semester", ["1", "2", "3", "4", "5", "6", "7", "8"]).notNull(),
  internal1: decimal("internal1", { precision: 5, scale: 2 }),
  internal2: decimal("internal2", { precision: 5, scale: 2 }),
  internal3: decimal("internal3", { precision: 5, scale: 2 }),
  assignment: decimal("assignment", { precision: 5, scale: 2 }),
  midTerm: decimal("midTerm", { precision: 5, scale: 2 }),
  finalExam: decimal("finalExam", { precision: 5, scale: 2 }),
  totalMarks: decimal("totalMarks", { precision: 5, scale: 2 }),
  grade: varchar("grade", { length: 5 }),
  gradePoint: decimal("gradePoint", { precision: 3, scale: 2 }),
  result: mysqlEnum("result", ["pass", "fail", "absent", "pending"]).default("pending").notNull(),
  academicYear: varchar("academicYear", { length: 20 }).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().notNull().$onUpdate(() => new Date()),
});

export type Grade = typeof grades.$inferSelect;
export type InsertGrade = typeof grades.$inferInsert;

// ─── Messages ───────────────────────────────────────────────────────
export const messages = mysqlTable("messages", {
  id: serial("id").primaryKey(),
  senderId: bigint("senderId", { mode: "number", unsigned: true }).notNull(),
  receiverId: bigint("receiverId", { mode: "number", unsigned: true }).notNull(),
  subject: varchar("subject", { length: 255 }),
  content: text("content").notNull(),
  isRead: boolean("isRead").default(false).notNull(),
  parentId: bigint("parentId", { mode: "number", unsigned: true }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Message = typeof messages.$inferSelect;
export type InsertMessage = typeof messages.$inferInsert;

// ─── Events (Calendar) ──────────────────────────────────────────────
export const events = mysqlTable("events", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  eventType: mysqlEnum("eventType", ["exam", "holiday", "activity", "meeting", "deadline", "other"]).notNull(),
  startDate: date("startDate").notNull(),
  endDate: date("endDate"),
  startTime: time("startTime"),
  endTime: time("endTime"),
  location: varchar("location", { length: 255 }),
  branch: mysqlEnum("branch", ["CSE", "IT", "ECE", "ME", "CE", "EE", "ALL"]),
  year: mysqlEnum("year", ["1", "2", "3", "4", "ALL"]),
  createdBy: bigint("createdBy", { mode: "number", unsigned: true }),
  isPublished: boolean("isPublished").default(true).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().notNull().$onUpdate(() => new Date()),
});

export type Event = typeof events.$inferSelect;
export type InsertEvent = typeof events.$inferInsert;

// ─── Announcements ──────────────────────────────────────────────────
export const announcements = mysqlTable("announcements", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  content: text("content").notNull(),
  category: mysqlEnum("category", ["general", "academic", "exam", "placement", "sports", "cultural", "urgent"]).default("general").notNull(),
  priority: mysqlEnum("priority", ["low", "medium", "high"]).default("medium").notNull(),
  branch: mysqlEnum("branch", ["CSE", "IT", "ECE", "ME", "CE", "EE", "ALL"]),
  year: mysqlEnum("year", ["1", "2", "3", "4", "ALL"]),
  postedBy: bigint("postedBy", { mode: "number", unsigned: true }),
  isPublished: boolean("isPublished").default(true).notNull(),
  viewCount: int("viewCount").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().notNull().$onUpdate(() => new Date()),
});

export type Announcement = typeof announcements.$inferSelect;
export type InsertAnnouncement = typeof announcements.$inferInsert;

// ─── Payments ───────────────────────────────────────────────────────
export const payments = mysqlTable("payments", {
  id: serial("id").primaryKey(),
  studentId: bigint("studentId", { mode: "number", unsigned: true }).notNull(),
  transactionId: varchar("transactionId", { length: 100 }).notNull().unique(),
  feeType: mysqlEnum("feeType", ["tuition", "exam", "library", "hostel", "transport", "miscellaneous"]).notNull(),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  paymentMethod: mysqlEnum("paymentMethod", ["online", "cash", "cheque", "upi", "card"]).notNull(),
  status: mysqlEnum("status", ["pending", "completed", "failed", "refunded"]).default("pending").notNull(),
  description: text("description"),
  paidAt: timestamp("paidAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Payment = typeof payments.$inferSelect;
export type InsertPayment = typeof payments.$inferInsert;

// ─── Timetable ──────────────────────────────────────────────────────
export const timetable = mysqlTable("timetable", {
  id: serial("id").primaryKey(),
  courseId: bigint("courseId", { mode: "number", unsigned: true }).notNull(),
  facultyId: bigint("facultyId", { mode: "number", unsigned: true }).notNull(),
  branch: mysqlEnum("branch", ["CSE", "IT", "ECE", "ME", "CE", "EE"]).notNull(),
  year: mysqlEnum("year", ["1", "2", "3", "4"]).notNull(),
  section: varchar("section", { length: 10 }).default("A").notNull(),
  dayOfWeek: mysqlEnum("dayOfWeek", ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday"]).notNull(),
  startTime: time("startTime").notNull(),
  endTime: time("endTime").notNull(),
  roomNo: varchar("roomNo", { length: 50 }),
  semester: mysqlEnum("semester", ["1", "2", "3", "4", "5", "6", "7", "8"]).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Timetable = typeof timetable.$inferSelect;
export type InsertTimetable = typeof timetable.$inferInsert;
