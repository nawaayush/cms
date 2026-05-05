import { z } from "zod";
import { createRouter, authedQuery, adminQuery } from "./middleware";
import {
  findAllPayments,
  findPaymentsByStudent,
  findPaymentById,
  createPayment,
  updatePaymentStatus,
  getPaymentStats,
} from "./queries/payments";

export const paymentRouter = createRouter({
  list: adminQuery.query(() => findAllPayments()),

  byStudent: authedQuery
    .input(z.object({ studentId: z.number() }))
    .query(({ input }) => findPaymentsByStudent(input.studentId)),

  byId: authedQuery
    .input(z.object({ id: z.number() }))
    .query(({ input }) => findPaymentById(input.id)),

  myPayments: authedQuery.query(({ ctx }) =>
    findPaymentsByStudent(ctx.user.id)
  ),

  create: authedQuery
    .input(z.object({
      studentId: z.number(),
      transactionId: z.string().min(1),
      feeType: z.enum(["tuition", "exam", "library", "hostel", "transport", "miscellaneous"]),
      amount: z.string(),
      paymentMethod: z.enum(["online", "cash", "cheque", "upi", "card"]),
      description: z.string().optional(),
    }))
    .mutation(({ input }) => createPayment(input)),

  updateStatus: adminQuery
    .input(z.object({
      id: z.number(),
      status: z.enum(["pending", "completed", "failed", "refunded"]),
    }))
    .mutation(({ input }) => updatePaymentStatus(input.id, input.status)),

  stats: authedQuery
    .input(z.object({ studentId: z.number() }))
    .query(({ input }) => getPaymentStats(input.studentId)),
});
