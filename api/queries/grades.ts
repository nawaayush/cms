import { eq, and, desc } from "drizzle-orm";
import { getDb } from "./connection";
import { grades } from "@db/schema";

export async function findGradesByStudent(studentId: number) {
  return getDb().query.grades.findMany({
    where: eq(grades.studentId, studentId),
    orderBy: desc(grades.createdAt),
  });
}

export async function findGradesByStudentAndSemester(studentId: number, semester: string) {
  return getDb().query.grades.findMany({
    where: and(
      eq(grades.studentId, studentId),
      eq(grades.semester, semester as "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8")
    ),
    orderBy: desc(grades.createdAt),
  });
}

export async function findGradeById(id: number) {
  return getDb().query.grades.findFirst({
    where: eq(grades.id, id),
  });
}

export async function findGradesByCourse(courseId: number) {
  return getDb().query.grades.findMany({
    where: eq(grades.courseId, courseId),
    orderBy: desc(grades.createdAt),
  });
}

export async function createGrade(data: {
  studentId: number;
  courseId: number;
  semester: string;
  internal1?: string;
  internal2?: string;
  internal3?: string;
  assignment?: string;
  midTerm?: string;
  finalExam?: string;
  totalMarks?: string;
  grade?: string;
  gradePoint?: string;
  result?: string;
  academicYear: string;
}) {
  const [{ id }] = await getDb()
    .insert(grades)
    .values({
      studentId: data.studentId,
      courseId: data.courseId,
      semester: data.semester as "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8",
      internal1: data.internal1,
      internal2: data.internal2,
      internal3: data.internal3,
      assignment: data.assignment,
      midTerm: data.midTerm,
      finalExam: data.finalExam,
      totalMarks: data.totalMarks,
      grade: data.grade,
      gradePoint: data.gradePoint,
      result: data.result as "pass" | "fail" | "absent" | "pending" | undefined,
      academicYear: data.academicYear,
    })
    .$returningId();
  return findGradeById(id);
}

export async function updateGrade(id: number, data: Partial<typeof grades.$inferInsert>) {
  await getDb()
    .update(grades)
    .set(data)
    .where(eq(grades.id, id));
  return findGradeById(id);
}

export async function deleteGrade(id: number) {
  await getDb().delete(grades).where(eq(grades.id, id));
}

export async function getGradeStats(studentId: number) {
  const allGrades = await getDb().select().from(grades).where(eq(grades.studentId, studentId));
  const completed = allGrades.filter(g => g.result === "pass").length;
  const failed = allGrades.filter(g => g.result === "fail").length;
  const pending = allGrades.filter(g => g.result === "pending").length;
  const avgGradePoint = allGrades.length > 0
    ? allGrades.reduce((sum, g) => sum + parseFloat(g.gradePoint || "0"), 0) / allGrades.length
    : 0;

  return { total: allGrades.length, completed, failed, pending, avgGradePoint: Math.round(avgGradePoint * 100) / 100 };
}
