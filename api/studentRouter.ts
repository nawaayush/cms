import { z } from "zod";
import { createRouter, authedQuery, adminQuery } from "./middleware";
import {
  findAllStudents,
  findStudentsByYear,
  findStudentById,
  findStudentByUserId,
  createStudent,
  updateStudent,
  deleteStudent,
  getStudentStats,
} from "./queries/students";

export const studentRouter = createRouter({
  list: adminQuery.query(() => findAllStudents()),

  listByYear: authedQuery
    .input(z.object({ year: z.string() }))
    .query(({ input }) => findStudentsByYear(input.year)),

  byId: authedQuery
    .input(z.object({ id: z.number() }))
    .query(({ input }) => findStudentById(input.id)),

  byUserId: authedQuery
    .input(z.object({ userId: z.number() }))
    .query(({ input }) => findStudentByUserId(input.userId)),

  me: authedQuery.query(({ ctx }) => findStudentByUserId(ctx.user.id)),

  create: adminQuery
    .input(z.object({
      userId: z.number(),
      rollNo: z.string().min(1),
      enrollmentNo: z.string().min(1),
      year: z.enum(["1", "2", "3", "4"]),
      branch: z.enum(["CSE", "IT", "ECE", "ME", "CE", "EE"]),
      section: z.string().optional(),
      phone: z.string().optional(),
      address: z.string().optional(),
      guardianName: z.string().optional(),
      guardianPhone: z.string().optional(),
      bloodGroup: z.string().optional(),
      dateOfBirth: z.string().optional(),
      admissionDate: z.string().optional(),
    }))
    .mutation(({ input }) => createStudent(input)),

  update: adminQuery
    .input(z.object({
      id: z.number(),
      data: z.object({
        rollNo: z.string().optional(),
        enrollmentNo: z.string().optional(),
        year: z.enum(["1", "2", "3", "4"]).optional(),
        branch: z.enum(["CSE", "IT", "ECE", "ME", "CE", "EE"]).optional(),
        section: z.string().optional(),
        phone: z.string().optional(),
        address: z.string().optional(),
        guardianName: z.string().optional(),
        guardianPhone: z.string().optional(),
        bloodGroup: z.string().optional(),
        status: z.enum(["active", "inactive", "suspended", "graduated"]).optional(),
      }),
    }))
    .mutation(({ input }) => updateStudent(input.id, input.data)),

  delete: adminQuery
    .input(z.object({ id: z.number() }))
    .mutation(({ input }) => deleteStudent(input.id)),

  stats: adminQuery.query(() => getStudentStats()),
});
