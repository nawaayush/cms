import { eq, desc } from "drizzle-orm";
import { getDb } from "./connection";
import { faculty } from "@db/schema";

export async function findAllFaculty() {
  return getDb().query.faculty.findMany({
    orderBy: desc(faculty.createdAt),
  });
}

export async function findFacultyById(id: number) {
  return getDb().query.faculty.findFirst({
    where: eq(faculty.id, id),
  });
}

export async function findFacultyByUserId(userId: number) {
  return getDb().query.faculty.findFirst({
    where: eq(faculty.userId, userId),
  });
}

export async function findFacultyByDepartment(department: string) {
  return getDb().query.faculty.findMany({
    where: eq(faculty.department, department as "CSE" | "IT" | "ECE" | "ME" | "CE" | "EE" | "ADMIN"),
  });
}

export async function createFaculty(data: {
  userId: number;
  employeeId: string;
  department: string;
  designation: string;
  qualification?: string;
  specialization?: string;
  experience?: number;
  phone?: string;
  joiningDate?: string;
}) {
  const [{ id }] = await getDb()
    .insert(faculty)
    .values({
      userId: data.userId,
      employeeId: data.employeeId,
      department: data.department as "CSE" | "IT" | "ECE" | "ME" | "CE" | "EE" | "ADMIN",
      designation: data.designation as "Professor" | "Associate Professor" | "Assistant Professor" | "Lecturer" | "HOD" | "Principal",
      qualification: data.qualification,
      specialization: data.specialization,
      experience: data.experience,
      phone: data.phone,
      joiningDate: data.joiningDate ? new Date(data.joiningDate) : undefined,
    })
    .$returningId();
  return findFacultyById(id);
}

export async function updateFaculty(id: number, data: Partial<typeof faculty.$inferInsert>) {
  await getDb()
    .update(faculty)
    .set(data)
    .where(eq(faculty.id, id));
  return findFacultyById(id);
}

export async function deleteFaculty(id: number) {
  await getDb().delete(faculty).where(eq(faculty.id, id));
}

export async function getFacultyStats() {
  const allFaculty = await getDb().select().from(faculty);
  const byDepartment = {
    CSE: allFaculty.filter(f => f.department === "CSE").length,
    IT: allFaculty.filter(f => f.department === "IT").length,
    ECE: allFaculty.filter(f => f.department === "ECE").length,
    ME: allFaculty.filter(f => f.department === "ME").length,
    CE: allFaculty.filter(f => f.department === "CE").length,
    EE: allFaculty.filter(f => f.department === "EE").length,
    ADMIN: allFaculty.filter(f => f.department === "ADMIN").length,
  };
  return { total: allFaculty.length, byDepartment };
}
