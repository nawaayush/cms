import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/providers/trpc";
import {
  BookOpen,
  CalendarCheck,
  Award,
  CreditCard,
  MessageSquare,
  Calendar,
  Megaphone,
  TrendingUp,
  Clock,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const isAdmin = user?.role === "admin";

  const { data: dashboardData, isLoading } = trpc.dashboard.studentDashboard.useQuery(
    { studentId: user?.id || 0 },
    { enabled: !!user?.id && !isAdmin }
  );

  const { data: adminStats } = trpc.dashboard.stats.useQuery(undefined, {
    enabled: isAdmin,
  });

  const { data: upcomingEvents } = trpc.event.upcoming.useQuery();
  const { data: announcements } = trpc.announcement.list.useQuery();
  const { data: unreadCount } = trpc.message.myUnreadCount.useQuery();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
      </div>
    );
  }

  // Admin Dashboard
  if (isAdmin && adminStats) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Admin Dashboard</h1>
          <p className="text-muted-foreground">Overview of IPS Academy system</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Students</p>
                  <p className="text-3xl font-bold">{adminStats.students.total}</p>
                </div>
                <BookOpen className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-900/20 dark:to-emerald-800/20 border-emerald-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Faculty</p>
                  <p className="text-3xl font-bold">{adminStats.faculty.total}</p>
                </div>
                <CalendarCheck className="w-8 h-8 text-emerald-600" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-violet-50 to-violet-100 dark:from-violet-900/20 dark:to-violet-800/20 border-violet-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Courses</p>
                  <p className="text-3xl font-bold">{adminStats.courses}</p>
                </div>
                <Award className="w-8 h-8 text-violet-600" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-900/20 dark:to-amber-800/20 border-amber-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Unread Messages</p>
                  <p className="text-3xl font-bold">{unreadCount || 0}</p>
                </div>
                <MessageSquare className="w-8 h-8 text-amber-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Student Distribution by Year
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {(["1", "2", "3", "4"] as const).map((year) => {
                  const count = adminStats.students.byYear[year];
                  const total = adminStats.students.total || 1;
                  return (
                    <div key={year}>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Year {year}</span>
                        <span className="font-medium">{count} students</span>
                      </div>
                      <Progress value={(count / total) * 100} className="h-2" />
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Megaphone className="w-5 h-5" />
                Recent Announcements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {adminStats.recentAnnouncements?.slice(0, 5).map((ann) => (
                  <div key={ann.id} className="flex items-start gap-3 p-2 rounded-lg hover:bg-accent/50 cursor-pointer transition-colors"
                    onClick={() => navigate("/announcements")}>
                    <AlertCircle className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm font-medium line-clamp-1">{ann.title}</p>
                      <p className="text-xs text-muted-foreground">{ann.category} - {ann.priority} priority</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Upcoming Events
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {adminStats.upcomingEvents?.slice(0, 6).map((event) => (
                <div key={event.id} className="p-3 border rounded-lg hover:bg-accent/50 cursor-pointer transition-colors"
                  onClick={() => navigate("/calendar")}>
                  <Badge variant="outline" className="mb-2">{event.eventType}</Badge>
                  <p className="font-medium text-sm">{event.title}</p>
                  <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                    <Clock className="w-3 h-3" />
                    {event.startDate ? new Date(event.startDate).toLocaleDateString() : "TBD"}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Student Dashboard
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Welcome back, {user?.name?.split(" ")[0] || "Student"}</h1>
          <p className="text-muted-foreground">Here is your academic overview</p>
        </div>
        {unreadCount ? (
          <Button variant="outline" size="sm" onClick={() => navigate("/messages")} className="gap-2">
            <MessageSquare className="w-4 h-4" />
            {unreadCount} new messages
          </Button>
        ) : null}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Attendance</p>
                <p className="text-2xl font-bold">{dashboardData?.attendance.percentage || 0}%</p>
              </div>
              <CalendarCheck className="w-8 h-8 text-blue-600" />
            </div>
            <Progress value={dashboardData?.attendance.percentage || 0} className="h-1.5 mt-3" />
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-900/20 dark:to-emerald-800/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">GPA</p>
                <p className="text-2xl font-bold">{dashboardData?.grades.avgGradePoint || "N/A"}</p>
              </div>
              <Award className="w-8 h-8 text-emerald-600" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-violet-50 to-violet-100 dark:from-violet-900/20 dark:to-violet-800/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Courses</p>
                <p className="text-2xl font-bold">{dashboardData?.grades.total || 0}</p>
              </div>
              <BookOpen className="w-8 h-8 text-violet-600" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-900/20 dark:to-amber-800/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Fees Paid</p>
                <p className="text-2xl font-bold">₹{dashboardData?.payments.totalPaid || 0}</p>
              </div>
              <CreditCard className="w-8 h-8 text-amber-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Upcoming Events
            </CardTitle>
            <Button variant="ghost" size="sm" onClick={() => navigate("/calendar")}>View All</Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {(upcomingEvents || []).slice(0, 5).map((event) => (
                <div key={event.id} className="flex items-start gap-3 p-2 rounded-lg hover:bg-accent/50 cursor-pointer transition-colors"
                  onClick={() => navigate("/calendar")}>
                  <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center shrink-0">
                    <Calendar className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{event.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {event.startDate ? new Date(event.startDate).toLocaleDateString() : "TBD"}
                      {event.location ? ` - ${event.location}` : ""}
                    </p>
                  </div>
                  <Badge variant="outline">{event.eventType}</Badge>
                </div>
              ))}
              {(!upcomingEvents || upcomingEvents.length === 0) && (
                <p className="text-sm text-muted-foreground text-center py-4">No upcoming events</p>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg flex items-center gap-2">
              <Megaphone className="w-5 h-5" />
              Announcements
            </CardTitle>
            <Button variant="ghost" size="sm" onClick={() => navigate("/announcements")}>View All</Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {(announcements || []).slice(0, 5).map((ann) => (
                <div key={ann.id} className="flex items-start gap-3 p-2 rounded-lg hover:bg-accent/50 cursor-pointer transition-colors"
                  onClick={() => navigate("/announcements")}>
                  <div className={`w-2 h-2 rounded-full mt-2 shrink-0 ${
                    ann.priority === "high" ? "bg-red-500" : ann.priority === "medium" ? "bg-amber-500" : "bg-blue-500"
                  }`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium line-clamp-1">{ann.title}</p>
                    <p className="text-xs text-muted-foreground">{ann.category}</p>
                  </div>
                </div>
              ))}
              {(!announcements || announcements.length === 0) && (
                <p className="text-sm text-muted-foreground text-center py-4">No announcements</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
