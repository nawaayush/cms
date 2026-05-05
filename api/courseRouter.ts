import { z } from "zod";
import { createRouter, authedQuery, adminQuery } from "./middleware";
import {
  findAllCourses,
  findCourseById,
  findCoursesByYearBranch,
  findCoursesByBranch,
  createCourse,
  updateCourse,
  deleteCourse,
} from "./queries/courses";

export const courseRouter = createRouter({
  list: authedQuery.query(() => findAllCourses()),

  byId: authedQuery
    .input(z.object({ id: z.number() }))
    .query(({ input }) => findCourseById(input.id)),

  byYearBranch: authedQuery
    .input(z.object({
      year: z.enum(["1", "2", "3", "4"]),
      branch: z.enum(["CSE", "IT", "ECE", "ME", "CE", "EE"]),
    }))
    .query(({ input }) => findCoursesByYearBranch(input.year, input.branch)),

  byBranch: authedQuery
    .input(z.object({ branch: z.string() }))
    .query(({ input }) => findCoursesByBranch(input.branch)),

  create: adminQuery
    .input(z.object({
      code: z.string().min(1),
      name: z.string().min(1),
      branch: z.enum(["CSE", "IT", "ECE", "ME", "CE", "EE"]),
      year: z.enum(["1", "2", "3", "4"]),
      semester: z.enum(["1", "2", "3", "4", "5", "6", "7", "8"]),
      credits: z.number().min(1).max(20),
      type: z.enum(["theory", "practical", "elective"]),
      description: z.string().optional(),
      facultyId: z.number().optional(),
    }))
    .mutation(({ input }) => createCourse(input)),

  update: adminQuery
    .input(z.object({
      id: z.number(),
      data: z.object({
        code: z.string().optional(),
        name: z.string().optional(),
        branch: z.enum(["CSE", "IT", "ECE", "ME", "CE", "EE"]).optional(),
        year: z.enum(["1", "2", "3", "4"]).optional(),
        semester: z.enum(["1", "2", "3", "4", "5", "6", "7", "8"]).optional(),
        credits: z.number().optional(),
        type: z.enum(["theory", "practical", "elective"]).optional(),
        description: z.string().optional(),
        facultyId: z.number().optional(),
      }),
    }))
    .mutation(({ input }) => updateCourse(input.id, input.data)),

  delete: adminQuery
    .input(z.object({ id: z.number() }))
    .mutation(({ input }) => deleteCourse(input.id)),
});
