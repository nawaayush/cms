import { z } from "zod";
import { createRouter, authedQuery, adminQuery } from "./middleware";
import {
  findAllAnnouncements,
  findAnnouncementById,
  findAnnouncementsByCategory,
  findAnnouncementsByYear,
  createAnnouncement,
  updateAnnouncement,
  deleteAnnouncement,
  incrementViewCount,
} from "./queries/announcements";

export const announcementRouter = createRouter({
  list: authedQuery.query(() => findAllAnnouncements()),

  byId: authedQuery
    .input(z.object({ id: z.number() }))
    .query(({ input }) => findAnnouncementById(input.id)),

  byCategory: authedQuery
    .input(z.object({ category: z.string() }))
    .query(({ input }) => findAnnouncementsByCategory(input.category)),

  byYear: authedQuery
    .input(z.object({ year: z.string() }))
    .query(({ input }) => findAnnouncementsByYear(input.year)),

  view: authedQuery
    .input(z.object({ id: z.number() }))
    .mutation(({ input }) => incrementViewCount(input.id)),

  create: adminQuery
    .input(z.object({
      title: z.string().min(1),
      content: z.string().min(1),
      category: z.enum(["general", "academic", "exam", "placement", "sports", "cultural", "urgent"]).optional(),
      priority: z.enum(["low", "medium", "high"]).optional(),
      branch: z.enum(["CSE", "IT", "ECE", "ME", "CE", "EE", "ALL"]).optional(),
      year: z.enum(["1", "2", "3", "4", "ALL"]).optional(),
    }))
    .mutation(({ ctx, input }) =>
      createAnnouncement({ ...input, postedBy: ctx.user.id })
    ),

  update: adminQuery
    .input(z.object({
      id: z.number(),
      data: z.object({
        title: z.string().optional(),
        content: z.string().optional(),
        category: z.enum(["general", "academic", "exam", "placement", "sports", "cultural", "urgent"]).optional(),
        priority: z.enum(["low", "medium", "high"]).optional(),
        branch: z.enum(["CSE", "IT", "ECE", "ME", "CE", "EE", "ALL"]).optional(),
        year: z.enum(["1", "2", "3", "4", "ALL"]).optional(),
        isPublished: z.boolean().optional(),
      }),
    }))
    .mutation(({ input }) => updateAnnouncement(input.id, input.data)),

  delete: adminQuery
    .input(z.object({ id: z.number() }))
    .mutation(({ input }) => deleteAnnouncement(input.id)),
});
