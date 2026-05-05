import { z } from "zod";
import { createRouter, authedQuery, adminQuery } from "./middleware";
import {
  findAttendanceByStudent,
  findAttendanceByStudentAndCourse,
  findAttendanceByCourseAndDate,
  markAttendance,
  updateAttendanceStatus,
  getAttendanceStats,
  getMonthlyAttendanceStats,
} from "./queries/attendance";

export const attendanceRouter = createRouter({
  listByStudent: authedQuery
    .input(z.object({ studentId: z.number() }))
    .query(({ input }) => findAttendanceByStudent(input.studentId)),

  listByStudentCourse: authedQuery
    .input(z.object({
      studentId: z.number(),
      courseId: z.number(),
    }))
    .query(({ input }) => findAttendanceByStudentAndCourse(input.studentId, input.courseId)),

  listByCourseDate: authedQuery
    .input(z.object({
      courseId: z.number(),
      date: z.string(),
    }))
    .query(({ input }) => findAttendanceByCourseAndDate(input.courseId, input.date)),

  myAttendance: authedQuery
    .input(z.object({ studentId: z.number() }).optional())
    .query(({ ctx, input }) => {
      const sid = input?.studentId ?? ctx.user.id;
      return findAttendanceByStudent(sid);
    }),

  mark: adminQuery
    .input(z.object({
      studentId: z.number(),
      courseId: z.number(),
      date: z.string(),
      status: z.enum(["present", "absent", "late", "excused"]),
      markedBy: z.number().optional(),
      remarks: z.string().optional(),
    }))
    .mutation(({ input }) => markAttendance(input)),

  markBulk: adminQuery
    .input(z.array(z.object({
      studentId: z.number(),
      courseId: z.number(),
      date: z.string(),
      status: z.enum(["present", "absent", "late", "excused"]),
      markedBy: z.number().optional(),
      remarks: z.string().optional(),
    })))
    .mutation(async ({ input }) => {
      const results = [];
      for (const record of input) {
        const id = await markAttendance(record);
        results.push(id);
      }
      return results;
    }),

  updateStatus: adminQuery
    .input(z.object({
      id: z.number(),
      status: z.enum(["present", "absent", "late", "excused"]),
      remarks: z.string().optional(),
    }))
    .mutation(({ input }) => updateAttendanceStatus(input.id, input.status, input.remarks)),

  stats: authedQuery
    .input(z.object({
      studentId: z.number(),
      courseId: z.number().optional(),
    }))
    .query(({ input }) => getAttendanceStats(input.studentId, input.courseId)),

  monthlyStats: authedQuery
    .input(z.object({
      studentId: z.number(),
      month: z.string(),
    }))
    .query(({ input }) => getMonthlyAttendanceStats(input.studentId, input.month)),
});
