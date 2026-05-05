import { z } from "zod";
import { createRouter, authedQuery, adminQuery } from "./middleware";
import {
  findAllFaculty,
  findFacultyById,
  findFacultyByUserId,
  findFacultyByDepartment,
  createFaculty,
  updateFaculty,
  deleteFaculty,
  getFacultyStats,
} from "./queries/faculty";

export const facultyRouter = createRouter({
  list: authedQuery.query(() => findAllFaculty()),

  byId: authedQuery
    .input(z.object({ id: z.number() }))
    .query(({ input }) => findFacultyById(input.id)),

  byUserId: authedQuery
    .input(z.object({ userId: z.number() }))
    .query(({ input }) => findFacultyByUserId(input.userId)),

  me: authedQuery.query(({ ctx }) => findFacultyByUserId(ctx.user.id)),

  byDepartment: authedQuery
    .input(z.object({ department: z.string() }))
    .query(({ input }) => findFacultyByDepartment(input.department)),

  create: adminQuery
    .input(z.object({
      userId: z.number(),
      employeeId: z.string().min(1),
      department: z.enum(["CSE", "IT", "ECE", "ME", "CE", "EE", "ADMIN"]),
      designation: z.enum(["Professor", "Associate Professor", "Assistant Professor", "Lecturer", "HOD", "Principal"]),
      qualification: z.string().optional(),
      specialization: z.string().optional(),
      experience: z.number().optional(),
      phone: z.string().optional(),
      joiningDate: z.string().optional(),
    }))
    .mutation(({ input }) => createFaculty(input)),

  update: adminQuery
    .input(z.object({
      id: z.number(),
      data: z.object({
        employeeId: z.string().optional(),
        department: z.enum(["CSE", "IT", "ECE", "ME", "CE", "EE", "ADMIN"]).optional(),
        designation: z.enum(["Professor", "Associate Professor", "Assistant Professor", "Lecturer", "HOD", "Principal"]).optional(),
        qualification: z.string().optional(),
        specialization: z.string().optional(),
        experience: z.number().optional(),
        phone: z.string().optional(),
        status: z.enum(["active", "inactive", "on_leave", "retired"]).optional(),
      }),
    }))
    .mutation(({ input }) => updateFaculty(input.id, input.data)),

  delete: adminQuery
    .input(z.object({ id: z.number() }))
    .mutation(({ input }) => deleteFaculty(input.id)),

  stats: adminQuery.query(() => getFacultyStats()),
});
