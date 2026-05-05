import { relations } from "drizzle-orm";
import { users, students, faculty, courses, enrollments, attendance, grades, messages, payments, timetable } from "./schema";

export const usersRelations = relations(users, ({ one }) => ({
  student: one(students, { fields: [users.id], references: [students.userId] }),
  faculty: one(faculty, { fields: [users.id], references: [faculty.userId] }),
}));

export const studentsRelations = relations(students, ({ one, many }) => ({
  user: one(users, { fields: [students.userId], references: [users.id] }),
  enrollments: many(enrollments),
  attendance: many(attendance),
  grades: many(grades),
  payments: many(payments),
}));

export const facultyRelations = relations(faculty, ({ one, many }) => ({
  user: one(users, { fields: [faculty.userId], references: [users.id] }),
  courses: many(courses),
  timetable: many(timetable),
}));

export const coursesRelations = relations(courses, ({ one, many }) => ({
  faculty: one(faculty, { fields: [courses.facultyId], references: [faculty.id] }),
  enrollments: many(enrollments),
  attendance: many(attendance),
  grades: many(grades),
  timetable: many(timetable),
}));

export const enrollmentsRelations = relations(enrollments, ({ one }) => ({
  student: one(students, { fields: [enrollments.studentId], references: [students.id] }),
  course: one(courses, { fields: [enrollments.courseId], references: [courses.id] }),
}));

export const attendanceRelations = relations(attendance, ({ one }) => ({
  student: one(students, { fields: [attendance.studentId], references: [students.id] }),
  course: one(courses, { fields: [attendance.courseId], references: [courses.id] }),
}));

export const gradesRelations = relations(grades, ({ one }) => ({
  student: one(students, { fields: [grades.studentId], references: [students.id] }),
  course: one(courses, { fields: [grades.courseId], references: [courses.id] }),
}));

export const messagesRelations = relations(messages, ({ one }) => ({
  sender: one(users, { fields: [messages.senderId], references: [users.id] }),
  receiver: one(users, { fields: [messages.receiverId], references: [users.id] }),
}));

export const paymentsRelations = relations(payments, ({ one }) => ({
  student: one(students, { fields: [payments.studentId], references: [students.id] }),
}));

export const timetableRelations = relations(timetable, ({ one }) => ({
  course: one(courses, { fields: [timetable.courseId], references: [courses.id] }),
  faculty: one(faculty, { fields: [timetable.facultyId], references: [faculty.id] }),
}));
