import { eq, and, desc } from "drizzle-orm";
import { getDb } from "./connection";
import { courses } from "@db/schema";

export async function findAllCourses() {
  return getDb().query.courses.findMany({
    orderBy: desc(courses.createdAt),
  });
}

export async function findCourseById(id: number) {
  return getDb().query.courses.findFirst({
    where: eq(courses.id, id),
  });
}

export async function findCoursesByYearBranch(year: string, branch: string) {
  return getDb().query.courses.findMany({
    where: and(
      eq(courses.year, year as "1" | "2" | "3" | "4"),
      eq(courses.branch, branch as "CSE" | "IT" | "ECE" | "ME" | "CE" | "EE")
    ),
  });
}

export async function findCoursesByBranch(branch: string) {
  return getDb().query.courses.findMany({
    where: eq(courses.branch, branch as "CSE" | "IT" | "ECE" | "ME" | "CE" | "EE"),
  });
}

export async function createCourse(data: {
  code: string;
  name: string;
  branch: string;
  year: string;
  semester: string;
  credits: number;
  type: string;
  description?: string;
  facultyId?: number;
}) {
  const [{ id }] = await getDb()
    .insert(courses)
    .values({
      ...data,
      year: data.year as "1" | "2" | "3" | "4",
      branch: data.branch as "CSE" | "IT" | "ECE" | "ME" | "CE" | "EE",
      semester: data.semester as "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8",
      type: data.type as "theory" | "practical" | "elective",
    })
    .$returningId();
  return findCourseById(id);
}

export async function updateCourse(id: number, data: Partial<typeof courses.$inferInsert>) {
  await getDb()
    .update(courses)
    .set(data)
    .where(eq(courses.id, id));
  return findCourseById(id);
}

export async function deleteCourse(id: number) {
  await getDb().delete(courses).where(eq(courses.id, id));
}
