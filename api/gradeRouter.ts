import { z } from "zod";
import { createRouter, authedQuery, adminQuery } from "./middleware";
import {
  findGradesByStudent,
  findGradesByStudentAndSemester,
  findGradeById,
  findGradesByCourse,
  createGrade,
  updateGrade,
  deleteGrade,
  getGradeStats,
} from "./queries/grades";

export const gradeRouter = createRouter({
  listByStudent: authedQuery
    .input(z.object({ studentId: z.number() }))
    .query(({ input }) => findGradesByStudent(input.studentId)),

  listByStudentSemester: authedQuery
    .input(z.object({
      studentId: z.number(),
      semester: z.enum(["1", "2", "3", "4", "5", "6", "7", "8"]),
    }))
    .query(({ input }) => findGradesByStudentAndSemester(input.studentId, input.semester)),

  byId: authedQuery
    .input(z.object({ id: z.number() }))
    .query(({ input }) => findGradeById(input.id)),

  listByCourse: authedQuery
    .input(z.object({ courseId: z.number() }))
    .query(({ input }) => findGradesByCourse(input.courseId)),

  create: adminQuery
    .input(z.object({
      studentId: z.number(),
      courseId: z.number(),
      semester: z.enum(["1", "2", "3", "4", "5", "6", "7", "8"]),
      internal1: z.string().optional(),
      internal2: z.string().optional(),
      internal3: z.string().optional(),
      assignment: z.string().optional(),
      midTerm: z.string().optional(),
      finalExam: z.string().optional(),
      totalMarks: z.string().optional(),
      grade: z.string().optional(),
      gradePoint: z.string().optional(),
      result: z.enum(["pass", "fail", "absent", "pending"]).optional(),
      academicYear: z.string(),
    }))
    .mutation(({ input }) => createGrade(input)),

  update: adminQuery
    .input(z.object({
      id: z.number(),
      data: z.object({
        internal1: z.string().optional(),
        internal2: z.string().optional(),
        internal3: z.string().optional(),
        assignment: z.string().optional(),
        midTerm: z.string().optional(),
        finalExam: z.string().optional(),
        totalMarks: z.string().optional(),
        grade: z.string().optional(),
        gradePoint: z.string().optional(),
        result: z.enum(["pass", "fail", "absent", "pending"]).optional(),
      }),
    }))
    .mutation(({ input }) => updateGrade(input.id, input.data)),

  delete: adminQuery
    .input(z.object({ id: z.number() }))
    .mutation(({ input }) => deleteGrade(input.id)),

  stats: authedQuery
    .input(z.object({ studentId: z.number() }))
    .query(({ input }) => getGradeStats(input.studentId)),
});
