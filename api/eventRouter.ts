import { z } from "zod";
import { createRouter, authedQuery, adminQuery } from "./middleware";
import {
  findAllEvents,
  findEventById,
  findEventsByType,
  findUpcomingEvents,
  findEventsByYear,
  createEvent,
  updateEvent,
  deleteEvent,
} from "./queries/events";

export const eventRouter = createRouter({
  list: authedQuery.query(() => findAllEvents()),

  upcoming: authedQuery.query(() => findUpcomingEvents()),

  byId: authedQuery
    .input(z.object({ id: z.number() }))
    .query(({ input }) => findEventById(input.id)),

  byType: authedQuery
    .input(z.object({ eventType: z.string() }))
    .query(({ input }) => findEventsByType(input.eventType)),

  byYear: authedQuery
    .input(z.object({ year: z.string() }))
    .query(({ input }) => findEventsByYear(input.year)),

  create: adminQuery
    .input(z.object({
      title: z.string().min(1),
      description: z.string().optional(),
      eventType: z.enum(["exam", "holiday", "activity", "meeting", "deadline", "other"]),
      startDate: z.string(),
      endDate: z.string().optional(),
      startTime: z.string().optional(),
      endTime: z.string().optional(),
      location: z.string().optional(),
      branch: z.enum(["CSE", "IT", "ECE", "ME", "CE", "EE", "ALL"]).optional(),
      year: z.enum(["1", "2", "3", "4", "ALL"]).optional(),
    }))
    .mutation(({ ctx, input }) =>
      createEvent({ ...input, createdBy: ctx.user.id })
    ),

  update: adminQuery
    .input(z.object({
      id: z.number(),
      data: z.object({
        title: z.string().optional(),
        description: z.string().optional(),
        eventType: z.enum(["exam", "holiday", "activity", "meeting", "deadline", "other"]).optional(),
        startDate: z.string().optional().transform(v => v ? new Date(v) : undefined),
        endDate: z.string().optional().transform(v => v ? new Date(v) : undefined),
        startTime: z.string().optional(),
        endTime: z.string().optional(),
        location: z.string().optional(),
        branch: z.enum(["CSE", "IT", "ECE", "ME", "CE", "EE", "ALL"]).optional(),
        year: z.enum(["1", "2", "3", "4", "ALL"]).optional(),
        isPublished: z.boolean().optional(),
      }),
    }))
    .mutation(({ input }) => updateEvent(input.id, input.data)),

  delete: adminQuery
    .input(z.object({ id: z.number() }))
    .mutation(({ input }) => deleteEvent(input.id)),
});
