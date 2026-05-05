import { eq, and, gte, desc } from "drizzle-orm";
import { getDb } from "./connection";
import { events } from "@db/schema";

export async function findAllEvents() {
  return getDb().query.events.findMany({
    where: eq(events.isPublished, true),
    orderBy: desc(events.startDate),
  });
}

export async function findEventById(id: number) {
  return getDb().query.events.findFirst({
    where: eq(events.id, id),
  });
}

export async function findEventsByType(eventType: string) {
  return getDb().query.events.findMany({
    where: and(
      eq(events.eventType, eventType as "exam" | "holiday" | "activity" | "meeting" | "deadline" | "other"),
      eq(events.isPublished, true)
    ),
    orderBy: desc(events.startDate),
  });
}

export async function findUpcomingEvents() {
  const today = new Date().toISOString().split("T")[0];
  return getDb().query.events.findMany({
    where: and(
      gte(events.startDate, new Date(today)),
      eq(events.isPublished, true)
    ),
    orderBy: events.startDate,
  });
}

export async function findEventsByYear(year: string) {
  return getDb().query.events.findMany({
    where: and(
      eq(events.year, year as "1" | "2" | "3" | "4" | "ALL"),
      eq(events.isPublished, true)
    ),
    orderBy: desc(events.startDate),
  });
}

export async function createEvent(data: {
  title: string;
  description?: string;
  eventType: string;
  startDate: string;
  endDate?: string;
  startTime?: string;
  endTime?: string;
  location?: string;
  branch?: string;
  year?: string;
  createdBy?: number;
}) {
  const [{ id }] = await getDb()
    .insert(events)
    .values({
      title: data.title,
      description: data.description,
      eventType: data.eventType as "exam" | "holiday" | "activity" | "meeting" | "deadline" | "other",
      startDate: new Date(data.startDate),
      endDate: data.endDate ? new Date(data.endDate) : undefined,
      startTime: data.startTime,
      endTime: data.endTime,
      location: data.location,
      branch: data.branch as "CSE" | "IT" | "ECE" | "ME" | "CE" | "EE" | "ALL" | undefined,
      year: data.year as "1" | "2" | "3" | "4" | "ALL" | undefined,
      createdBy: data.createdBy,
    })
    .$returningId();
  return findEventById(id);
}

export async function updateEvent(id: number, data: Partial<typeof events.$inferInsert>) {
  await getDb()
    .update(events)
    .set(data)
    .where(eq(events.id, id));
  return findEventById(id);
}

export async function deleteEvent(id: number) {
  await getDb().delete(events).where(eq(events.id, id));
}
