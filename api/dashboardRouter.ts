import { z } from "zod";
import { authedQuery, adminQuery, createRouter } from "./middleware";
import { getDb } from "./queries/connection";
import { courses, attendance, grades, payments, messages, events, announcements } from "@db/schema";
import { eq, and, gte, desc } from "drizzle-orm";
import { getStudentStats } from "./queries/students";
import { getFacultyStats } from "./queries/faculty";

export const dashboardRouter = createRouter({
  stats: adminQuery.query(async () => {
    const db = getDb();
    const studentStats = await getStudentStats();
    const facultyStats = await getFacultyStats();
    const totalCourses = await db.select().from(courses);
    const recentPayments = await db.select().from(payments).orderBy(desc(payments.createdAt)).limit(5);
    const upcomingEvents = await db
      .select()
      .from(events)
      .where(and(gte(events.startDate, new Date()), eq(events.isPublished, true)))
      .orderBy(events.startDate)
      .limit(5);
    const recentAnnouncements = await db
      .select()
      .from(announcements)
      .where(eq(announcements.isPublished, true))
      .orderBy(desc(announcements.createdAt))
      .limit(5);

    return {
      students: studentStats,
      faculty: facultyStats,
      courses: totalCourses.length,
      recentPayments,
      upcomingEvents,
      recentAnnouncements,
    };
  }),

  studentDashboard: authedQuery
    .input(z.object({ studentId: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();

      // Get attendance stats
      const attendanceRecords = await db
        .select()
        .from(attendance)
        .where(eq(attendance.studentId, input.studentId));
      const totalClasses = attendanceRecords.length;
      const presentClasses = attendanceRecords.filter(r => r.status === "present").length;
      const attendancePercentage = totalClasses > 0 ? Math.round((presentClasses / totalClasses) * 100) : 0;

      // Get grade stats
      const gradeRecords = await db
        .select()
        .from(grades)
        .where(eq(grades.studentId, input.studentId));
      const avgGradePoint = gradeRecords.length > 0
        ? gradeRecords.reduce((sum, g) => sum + parseFloat(g.gradePoint || "0"), 0) / gradeRecords.length
        : 0;

      // Get upcoming events
      const upcomingEvents = await db
        .select()
        .from(events)
        .where(and(gte(events.startDate, new Date()), eq(events.isPublished, true)))
        .orderBy(events.startDate)
        .limit(5);

      // Get recent announcements
      const recentAnnouncements = await db
        .select()
        .from(announcements)
        .where(eq(announcements.isPublished, true))
        .orderBy(desc(announcements.createdAt))
        .limit(5);

      // Get unread messages
      const unreadMessages = await db
        .select()
        .from(messages)
        .where(and(eq(messages.receiverId, input.studentId), eq(messages.isRead, false)));

      // Get payment stats
      const paymentRecords = await db
        .select()
        .from(payments)
        .where(eq(payments.studentId, input.studentId));
      const totalPaid = paymentRecords
        .filter(p => p.status === "completed")
        .reduce((sum, p) => sum + parseFloat(p.amount), 0);
      const pendingPayments = paymentRecords.filter(p => p.status === "pending").length;

      return {
        attendance: {
          total: totalClasses,
          present: presentClasses,
          percentage: attendancePercentage,
        },
        grades: {
          total: gradeRecords.length,
          avgGradePoint: Math.round(avgGradePoint * 100) / 100,
        },
        upcomingEvents,
        recentAnnouncements,
        unreadMessages: unreadMessages.length,
        payments: {
          totalPaid: Math.round(totalPaid * 100) / 100,
          pending: pendingPayments,
        },
      };
    }),
});
