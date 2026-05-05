import { useState } from "react";
import { trpc } from "@/providers/trpc";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Shield,
  Users,
  BookOpen,
  TrendingUp,
  GraduationCap,
  Plus,
  Trash2,
  Megaphone,
  Calendar,
  IndianRupee,
} from "lucide-react";

export default function Admin() {
  const [activeTab, setActiveTab] = useState("overview");
  const { data: stats } = trpc.dashboard.stats.useQuery();
  const { data: allStudents } = trpc.student.list.useQuery();
  const { data: allFaculty } = trpc.faculty.list.useQuery();
  const { data: allCourses } = trpc.course.list.useQuery();
  const { data: allPayments } = trpc.payment.list.useQuery();

  const utils = trpc.useUtils();

  const deleteStudent = trpc.student.delete.useMutation({
    onSuccess: () => { utils.student.list.invalidate(); utils.dashboard.stats.invalidate(); },
  });

  if (!stats) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Shield className="w-8 h-8 text-blue-600" />
        <div>
          <h1 className="text-2xl font-bold">Admin Panel</h1>
          <p className="text-muted-foreground">System administration and management</p>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="flex-wrap">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="students">Students</TabsTrigger>
          <TabsTrigger value="faculty">Faculty</TabsTrigger>
          <TabsTrigger value="courses">Courses</TabsTrigger>
          <TabsTrigger value="payments">Payments</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-4 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Students</p>
                    <p className="text-2xl font-bold">{stats.students.total}</p>
                  </div>
                  <Users className="w-8 h-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Faculty</p>
                    <p className="text-2xl font-bold">{stats.faculty.total}</p>
                  </div>
                  <GraduationCap className="w-8 h-8 text-emerald-600" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Courses</p>
                    <p className="text-2xl font-bold">{stats.courses}</p>
                  </div>
                  <BookOpen className="w-8 h-8 text-violet-600" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Payments</p>
                    <p className="text-2xl font-bold">{allPayments?.length || 0}</p>
                  </div>
                  <IndianRupee className="w-8 h-8 text-amber-600" />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Students by Year</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {(["1", "2", "3", "4"] as const).map((year) => {
                    const count = stats.students.byYear[year];
                    const total = stats.students.total || 1;
                    return (
                      <div key={year}>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Year {year}</span>
                          <span className="font-medium">{count} students ({Math.round((count / total) * 100)}%)</span>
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
                <CardTitle className="text-base">Students by Branch</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {Object.entries(stats.students.byBranch).map(([branch, count]) => {
                    const total = stats.students.total || 1;
                    return (
                      <div key={branch}>
                        <div className="flex justify-between text-sm mb-1">
                          <span>{branch}</span>
                          <span className="font-medium">{count} students</span>
                        </div>
                        <Progress value={(count / total) * 100} className="h-2" />
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="students" className="mt-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-base">All Students ({allStudents?.length || 0})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 max-h-[600px] overflow-y-auto">
                {(allStudents || []).map((student) => (
                  <div key={student.id} className="flex items-center gap-3 p-3 rounded-lg border hover:bg-accent/50">
                    <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-sm font-medium text-blue-600">
                      {student.rollNo.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{student.rollNo}</p>
                      <p className="text-xs text-muted-foreground">{student.enrollmentNo}</p>
                    </div>
                    <Badge variant="outline">Year {student.year}</Badge>
                    <Badge variant="outline">{student.branch}</Badge>
                    <Badge className={student.status === "active" ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-800"}>
                      {student.status}
                    </Badge>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-6 w-6 p-0"
                      onClick={() => deleteStudent.mutate({ id: student.id })}
                    >
                      <Trash2 className="w-3 h-3 text-red-500" />
                    </Button>
                  </div>
                ))}
                {(!allStudents || allStudents.length === 0) && (
                  <p className="text-sm text-muted-foreground text-center py-8">No students registered</p>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="faculty" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">All Faculty ({allFaculty?.length || 0})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 max-h-[600px] overflow-y-auto">
                {(allFaculty || []).map((f) => (
                  <div key={f.id} className="flex items-center gap-3 p-3 rounded-lg border hover:bg-accent/50">
                    <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-sm font-medium text-emerald-600">
                      {f.employeeId.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{f.employeeId}</p>
                      <p className="text-xs text-muted-foreground">{f.designation}</p>
                    </div>
                    <Badge variant="outline">{f.department}</Badge>
                    <Badge className={f.status === "active" ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-800"}>
                      {f.status}
                    </Badge>
                  </div>
                ))}
                {(!allFaculty || allFaculty.length === 0) && (
                  <p className="text-sm text-muted-foreground text-center py-8">No faculty registered</p>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="courses" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">All Courses ({allCourses?.length || 0})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {(allCourses || []).map((course) => (
                  <div key={course.id} className="p-3 rounded-lg border hover:bg-accent/50">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-sm font-medium">{course.name}</p>
                      <Badge variant="outline">{course.code}</Badge>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span>Year {course.year}</span>
                      <span>{course.branch}</span>
                      <span>Sem {course.semester}</span>
                      <span>{course.credits} credits</span>
                    </div>
                  </div>
                ))}
              </div>
              {(!allCourses || allCourses.length === 0) && (
                <p className="text-sm text-muted-foreground text-center py-8">No courses available</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payments" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">All Payments ({allPayments?.length || 0})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 max-h-[600px] overflow-y-auto">
                {(allPayments || []).map((payment) => (
                  <div key={payment.id} className="flex items-center gap-3 p-3 rounded-lg border hover:bg-accent/50">
                    <div className="flex-1">
                      <p className="text-sm font-medium capitalize">{payment.feeType} Fee</p>
                      <p className="text-xs text-muted-foreground">{payment.transactionId}</p>
                    </div>
                    <p className="text-sm font-bold">₹{parseFloat(payment.amount).toLocaleString()}</p>
                    <Badge className={
                      payment.status === "completed" ? "bg-emerald-100 text-emerald-800" :
                      payment.status === "pending" ? "bg-amber-100 text-amber-800" :
                      "bg-red-100 text-red-800"
                    }>
                      {payment.status}
                    </Badge>
                  </div>
                ))}
                {(!allPayments || allPayments.length === 0) && (
                  <p className="text-sm text-muted-foreground text-center py-8">No payment records</p>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
