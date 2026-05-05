import { eq, desc } from "drizzle-orm";
import { getDb } from "./connection";
import { students } from "@db/schema";

export async function findAllStudents() {
  return getDb().query.students.findMany({
    orderBy: desc(students.createdAt),
  });
}

export async function findStudentsByYear(year: string) {
  return getDb().query.students.findMany({
    where: eq(students.year, year as "1" | "2" | "3" | "4"),
    orderBy: desc(students.createdAt),
  });
}

export async function findStudentById(id: number) {
  return getDb().query.students.findFirst({
    where: eq(students.id, id),
  });
}

export async function findStudentByUserId(userId: number) {
  return getDb().query.students.findFirst({
    where: eq(students.userId, userId),
  });
}

export async function findStudentByRollNo(rollNo: string) {
  return getDb().query.students.findFirst({
    where: eq(students.rollNo, rollNo),
  });
}

export async function createStudent(data: {
  userId: number;
  rollNo: string;
  enrollmentNo: string;
  year: string;
  branch: string;
  section?: string;
  phone?: string;
  address?: string;
  guardianName?: string;
  guardianPhone?: string;
  bloodGroup?: string;
  dateOfBirth?: string;
  admissionDate?: string;
}) {
  const [{ id }] = await getDb()
    .insert(students)
    .values({
      userId: data.userId,
      rollNo: data.rollNo,
      enrollmentNo: data.enrollmentNo,
      year: data.year as "1" | "2" | "3" | "4",
      branch: data.branch as "CSE" | "IT" | "ECE" | "ME" | "CE" | "EE",
      section: data.section || "A",
      phone: data.phone,
      address: data.address,
      guardianName: data.guardianName,
      guardianPhone: data.guardianPhone,
      bloodGroup: data.bloodGroup,
      dateOfBirth: data.dateOfBirth ? new Date(data.dateOfBirth) : undefined,
      admissionDate: data.admissionDate ? new Date(data.admissionDate) : undefined,
    })
    .$returningId();
  return findStudentById(id);
}

export async function updateStudent(id: number, data: Partial<typeof students.$inferInsert>) {
  await getDb()
    .update(students)
    .set(data)
    .where(eq(students.id, id));
  return findStudentById(id);
}

export async function deleteStudent(id: number) {
  await getDb().delete(students).where(eq(students.id, id));
}

export async function getStudentCountByYear(year: string) {
  const rows = await getDb()
    .select()
    .from(students)
    .where(eq(students.year, year as "1" | "2" | "3" | "4"));
  return rows.length;
}

export async function getStudentStats() {
  const allStudents = await getDb().select().from(students);
  const byYear = {
    "1": allStudents.filter(s => s.year === "1").length,
    "2": allStudents.filter(s => s.year === "2").length,
    "3": allStudents.filter(s => s.year === "3").length,
    "4": allStudents.filter(s => s.year === "4").length,
  };
  const byBranch = {
    CSE: allStudents.filter(s => s.branch === "CSE").length,
    IT: allStudents.filter(s => s.branch === "IT").length,
    ECE: allStudents.filter(s => s.branch === "ECE").length,
    ME: allStudents.filter(s => s.branch === "ME").length,
    CE: allStudents.filter(s => s.branch === "CE").length,
    EE: allStudents.filter(s => s.branch === "EE").length,
  };
  return { total: allStudents.length, byYear, byBranch };
}
