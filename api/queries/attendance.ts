import { eq, and, gte, lte, desc } from "drizzle-orm";
import { getDb } from "./connection";
import { attendance } from "@db/schema";

export async function findAttendanceByStudent(studentId: number) {
  return getDb().query.attendance.findMany({
    where: eq(attendance.studentId, studentId),
    orderBy: desc(attendance.date),
  });
}

export async function findAttendanceByStudentAndCourse(studentId: number, courseId: number) {
  return getDb().query.attendance.findMany({
    where: and(
      eq(attendance.studentId, studentId),
      eq(attendance.courseId, courseId)
    ),
    orderBy: desc(attendance.date),
  });
}

export async function findAttendanceByDate(date: string) {
  return getDb().query.attendance.findMany({
    where: eq(attendance.date, new Date(date)),
    orderBy: desc(attendance.createdAt),
  });
}

export async function findAttendanceByCourseAndDate(courseId: number, date: string) {
  return getDb().query.attendance.findMany({
    where: and(
      eq(attendance.courseId, courseId),
      eq(attendance.date, new Date(date))
    ),
  });
}

export async function markAttendance(data: {
  studentId: number;
  courseId: number;
  date: string;
  status: string;
  markedBy?: number;
  remarks?: string;
}) {
  const [{ id }] = await getDb()
    .insert(attendance)
    .values({
      studentId: data.studentId,
      courseId: data.courseId,
      date: new Date(data.date),
      status: data.status as "present" | "absent" | "late" | "excused",
      markedBy: data.markedBy,
      remarks: data.remarks,
    })
    .$returningId();
  return id;
}

export async function updateAttendanceStatus(id: number, status: string, remarks?: string) {
  await getDb()
    .update(attendance)
    .set({ status: status as "present" | "absent" | "late" | "excused", remarks })
    .where(eq(attendance.id, id));
}

export async function getAttendanceStats(studentId: number, courseId?: number) {
  const conditions = courseId
    ? and(eq(attendance.studentId, studentId), eq(attendance.courseId, courseId))
    : eq(attendance.studentId, studentId);

  const records = await getDb().select().from(attendance).where(conditions);
  const total = records.length;
  const present = records.filter(r => r.status === "present").length;
  const absent = records.filter(r => r.status === "absent").length;
  const late = records.filter(r => r.status === "late").length;
  const excused = records.filter(r => r.status === "excused").length;
  const percentage = total > 0 ? ((present + late) / total) * 100 : 0;

  return { total, present, absent, late, excused, percentage: Math.round(percentage * 100) / 100 };
}

export async function getMonthlyAttendanceStats(studentId: number, month: string) {
  const [year, mon] = month.split("-");
  const startDate = `${year}-${mon}-01`;
  const endDate = new Date(parseInt(year), parseInt(mon), 0).toISOString().split("T")[0];

  const records = await getDb()
    .select()
    .from(attendance)
    .where(
      and(
        eq(attendance.studentId, studentId),
        gte(attendance.date, new Date(startDate)),
        lte(attendance.date, new Date(endDate))
      )
    );

  const total = records.length;
  const present = records.filter(r => r.status === "present").length;
  const absent = records.filter(r => r.status === "absent").length;
  const percentage = total > 0 ? (present / total) * 100 : 0;

  return { total, present, absent, percentage: Math.round(percentage * 100) / 100 };
}
