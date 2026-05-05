import { eq, and, desc } from "drizzle-orm";
import { getDb } from "./connection";
import { announcements } from "@db/schema";

export async function findAllAnnouncements() {
  return getDb().query.announcements.findMany({
    where: eq(announcements.isPublished, true),
    orderBy: desc(announcements.createdAt),
  });
}

export async function findAnnouncementById(id: number) {
  return getDb().query.announcements.findFirst({
    where: eq(announcements.id, id),
  });
}

export async function findAnnouncementsByCategory(category: string) {
  return getDb().query.announcements.findMany({
    where: and(
      eq(announcements.category, category as "general" | "academic" | "exam" | "placement" | "sports" | "cultural" | "urgent"),
      eq(announcements.isPublished, true)
    ),
    orderBy: desc(announcements.createdAt),
  });
}

export async function findAnnouncementsByPriority(priority: string) {
  return getDb().query.announcements.findMany({
    where: and(
      eq(announcements.priority, priority as "low" | "medium" | "high"),
      eq(announcements.isPublished, true)
    ),
    orderBy: desc(announcements.createdAt),
  });
}

export async function findAnnouncementsByYear(year: string) {
  return getDb().query.announcements.findMany({
    where: and(
      eq(announcements.year, year as "1" | "2" | "3" | "4" | "ALL"),
      eq(announcements.isPublished, true)
    ),
    orderBy: desc(announcements.createdAt),
  });
}

export async function createAnnouncement(data: {
  title: string;
  content: string;
  category?: string;
  priority?: string;
  branch?: string;
  year?: string;
  postedBy?: number;
}) {
  const [{ id }] = await getDb()
    .insert(announcements)
    .values({
      title: data.title,
      content: data.content,
      category: data.category as "general" | "academic" | "exam" | "placement" | "sports" | "cultural" | "urgent" | undefined,
      priority: data.priority as "low" | "medium" | "high" | undefined,
      branch: data.branch as "CSE" | "IT" | "ECE" | "ME" | "CE" | "EE" | "ALL" | undefined,
      year: data.year as "1" | "2" | "3" | "4" | "ALL" | undefined,
      postedBy: data.postedBy,
    })
    .$returningId();
  return findAnnouncementById(id);
}

export async function updateAnnouncement(id: number, data: Partial<typeof announcements.$inferInsert>) {
  await getDb()
    .update(announcements)
    .set(data)
    .where(eq(announcements.id, id));
  return findAnnouncementById(id);
}

export async function deleteAnnouncement(id: number) {
  await getDb().delete(announcements).where(eq(announcements.id, id));
}

export async function incrementViewCount(id: number) {
  const ann = await findAnnouncementById(id);
  if (ann) {
    await getDb()
      .update(announcements)
      .set({ viewCount: ann.viewCount + 1 })
      .where(eq(announcements.id, id));
  }
}
