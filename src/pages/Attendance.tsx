import { useState } from "react";
import { trpc } from "@/providers/trpc";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CalendarCheck, TrendingUp, CheckCircle2, XCircle, Clock, AlertCircle } from "lucide-react";

export default function Attendance() {
  const [studentId, setStudentId] = useState<number>(1);
  const [month, setMonth] = useState<string>("2025-01");

  const { data: stats } = trpc.attendance.stats.useQuery({ studentId });
  const { data: monthlyStats } = trpc.attendance.monthlyStats.useQuery({ studentId, month });
  const { data: attendanceRecords } = trpc.attendance.listByStudent.useQuery({ studentId });

  const statusConfig: Record<string, { color: string; icon: typeof CheckCircle2 }> = {
    present: { color: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30", icon: CheckCircle2 },
    absent: { color: "bg-red-100 text-red-800 dark:bg-red-900/30", icon: XCircle },
    late: { color: "bg-amber-100 text-amber-800 dark:bg-amber-900/30", icon: Clock },
    excused: { color: "bg-blue-100 text-blue-800 dark:bg-blue-900/30", icon: AlertCircle },
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Attendance</h1>
        <p className="text-muted-foreground">Track your class attendance records</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-900/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Overall %</p>
                <p className="text-2xl font-bold">{stats?.percentage || 0}%</p>
              </div>
              <TrendingUp className="w-8 h-8 text-emerald-600" />
            </div>
            <Progress value={stats?.percentage || 0} className="h-1.5 mt-3" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Present</p>
                <p className="text-2xl font-bold text-emerald-600">{stats?.present || 0}</p>
              </div>
              <CheckCircle2 className="w-8 h-8 text-emerald-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Absent</p>
                <p className="text-2xl font-bold text-red-600">{stats?.absent || 0}</p>
              </div>
              <XCircle className="w-8 h-8 text-red-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Late</p>
                <p className="text-2xl font-bold text-amber-600">{stats?.late || 0}</p>
              </div>
              <Clock className="w-8 h-8 text-amber-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {monthlyStats && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <CalendarCheck className="w-4 h-4" />
              Monthly Stats ({month})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-6">
              <div className="flex-1">
                <div className="flex justify-between text-sm mb-2">
                  <span>Attendance Rate</span>
                  <span className="font-medium">{monthlyStats.percentage}%</span>
                </div>
                <Progress value={monthlyStats.percentage} className="h-2" />
              </div>
              <div className="text-sm text-muted-foreground shrink-0">
                {monthlyStats.present}/{monthlyStats.total} classes
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Recent Attendance Records</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {(attendanceRecords || []).slice(0, 50).map((record) => {
              const config = statusConfig[record.status] || statusConfig.present;
              const Icon = config.icon;
              return (
                <div key={record.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-accent/50">
                  <Icon className={`w-4 h-4 ${record.status === "present" ? "text-emerald-600" : record.status === "absent" ? "text-red-600" : "text-amber-600"}`} />
                  <div className="flex-1">
                    <p className="text-sm font-medium">Course #{record.courseId}</p>
                    <p className="text-xs text-muted-foreground">
                      {record.date ? new Date(record.date).toLocaleDateString() : "N/A"}
                    </p>
                  </div>
                  <Badge className={config.color} variant="secondary">{record.status}</Badge>
                </div>
              );
            })}
            {(!attendanceRecords || attendanceRecords.length === 0) && (
              <p className="text-sm text-muted-foreground text-center py-8">No attendance records found</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
