import { eq, desc } from "drizzle-orm";
import { getDb } from "./connection";
import { payments } from "@db/schema";

export async function findAllPayments() {
  return getDb().query.payments.findMany({
    orderBy: desc(payments.createdAt),
  });
}

export async function findPaymentsByStudent(studentId: number) {
  return getDb().query.payments.findMany({
    where: eq(payments.studentId, studentId),
    orderBy: desc(payments.createdAt),
  });
}

export async function findPaymentById(id: number) {
  return getDb().query.payments.findFirst({
    where: eq(payments.id, id),
  });
}

export async function findPaymentsByStatus(status: string) {
  return getDb().query.payments.findMany({
    where: eq(payments.status, status as "pending" | "completed" | "failed" | "refunded"),
    orderBy: desc(payments.createdAt),
  });
}

export async function createPayment(data: {
  studentId: number;
  transactionId: string;
  feeType: string;
  amount: string;
  paymentMethod: string;
  description?: string;
  status?: string;
}) {
  const [{ id }] = await getDb()
    .insert(payments)
    .values({
      studentId: data.studentId,
      transactionId: data.transactionId,
      feeType: data.feeType as "tuition" | "exam" | "library" | "hostel" | "transport" | "miscellaneous",
      amount: data.amount,
      paymentMethod: data.paymentMethod as "online" | "cash" | "cheque" | "upi" | "card",
      description: data.description,
      status: data.status as "pending" | "completed" | "failed" | "refunded" | undefined,
    })
    .$returningId();
  return findPaymentById(id);
}

export async function updatePaymentStatus(id: number, status: string) {
  await getDb()
    .update(payments)
    .set({
      status: status as "pending" | "completed" | "failed" | "refunded",
      paidAt: status === "completed" ? new Date() : undefined,
    })
    .where(eq(payments.id, id));
  return findPaymentById(id);
}

export async function getPaymentStats(studentId: number) {
  const allPayments = await findPaymentsByStudent(studentId);
  const total = allPayments.length;
  const completed = allPayments.filter(p => p.status === "completed").length;
  const pending = allPayments.filter(p => p.status === "pending").length;
  const failed = allPayments.filter(p => p.status === "failed").length;
  const totalAmount = allPayments
    .filter(p => p.status === "completed")
    .reduce((sum, p) => sum + parseFloat(p.amount), 0);

  return { total, completed, pending, failed, totalAmount: Math.round(totalAmount * 100) / 100 };
}
