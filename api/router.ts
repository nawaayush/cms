import { authRouter } from "./auth-router";
import { studentRouter } from "./studentRouter";
import { facultyRouter } from "./facultyRouter";
import { courseRouter } from "./courseRouter";
import { attendanceRouter } from "./attendanceRouter";
import { gradeRouter } from "./gradeRouter";
import { messageRouter } from "./messageRouter";
import { eventRouter } from "./eventRouter";
import { announcementRouter } from "./announcementRouter";
import { paymentRouter } from "./paymentRouter";
import { dashboardRouter } from "./dashboardRouter";
import { createRouter, publicQuery } from "./middleware";

export const appRouter = createRouter({
  ping: publicQuery.query(() => ({ ok: true, ts: Date.now() })),
  auth: authRouter,
  student: studentRouter,
  faculty: facultyRouter,
  course: courseRouter,
  attendance: attendanceRouter,
  grade: gradeRouter,
  message: messageRouter,
  event: eventRouter,
  announcement: announcementRouter,
  payment: paymentRouter,
  dashboard: dashboardRouter,
});

export type AppRouter = typeof appRouter;
