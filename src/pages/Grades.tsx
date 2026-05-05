import { useState } from "react";
import { trpc } from "@/providers/trpc";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Award, TrendingUp, BookOpen, Star } from "lucide-react";

export default function Grades() {
  const [studentId, setStudentId] = useState<number>(1);
  const [semester, setSemester] = useState<string>("1");

  const { data: allGrades } = trpc.grade.listByStudent.useQuery({ studentId });
  const { data: semesterGrades } = trpc.grade.listByStudentSemester.useQuery(
    { studentId, semester: semester as "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" }
  );
  const { data: stats } = trpc.grade.stats.useQuery({ studentId });

  const gradeColors: Record<string, string> = {
    A: "bg-emerald-100 text-emerald-800",
    B: "bg-blue-100 text-blue-800",
    C: "bg-amber-100 text-amber-800",
    D: "bg-orange-100 text-orange-800",
    F: "bg-red-100 text-red-800",
  };

  const resultColors: Record<string, string> = {
    pass: "bg-emerald-100 text-emerald-800",
    fail: "bg-red-100 text-red-800",
    pending: "bg-amber-100 text-amber-800",
    absent: "bg-slate-100 text-slate-800",
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Grades</h1>
        <p className="text-muted-foreground">View your academic performance</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Average GPA</p>
                <p className="text-2xl font-bold">{stats?.avgGradePoint || "N/A"}</p>
              </div>
              <Star className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Passed</p>
                <p className="text-2xl font-bold text-emerald-600">{stats?.completed || 0}</p>
              </div>
              <Award className="w-8 h-8 text-emerald-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Courses</p>
                <p className="text-2xl font-bold">{stats?.total || 0}</p>
              </div>
              <BookOpen className="w-8 h-8 text-violet-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex items-center gap-4">
        <span className="text-sm font-medium">Semester:</span>
        <Select value={semester} onValueChange={setSemester}>
          <SelectTrigger className="w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {["1", "2", "3", "4", "5", "6", "7", "8"].map((s) => (
              <SelectItem key={s} value={s}>Semester {s}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {(semesterGrades || []).map((grade) => (
          <Card key={grade.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-2">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-base">Course #{grade.courseId}</CardTitle>
                  <p className="text-xs text-muted-foreground">Semester {grade.semester} - {grade.academicYear}</p>
                </div>
                <div className="flex gap-2">
                  {grade.grade && (
                    <Badge className={gradeColors[grade.grade.charAt(0)] || ""}>{grade.grade}</Badge>
                  )}
                  <Badge className={resultColors[grade.result] || ""} variant="secondary">{grade.result}</Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-2 text-sm">
                {grade.internal1 && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Internal 1</span>
                    <span className="font-medium">{grade.internal1}</span>
                  </div>
                )}
                {grade.internal2 && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Internal 2</span>
                    <span className="font-medium">{grade.internal2}</span>
                  </div>
                )}
                {grade.midTerm && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Mid Term</span>
                    <span className="font-medium">{grade.midTerm}</span>
                  </div>
                )}
                {grade.finalExam && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Final</span>
                    <span className="font-medium">{grade.finalExam}</span>
                  </div>
                )}
                {grade.assignment && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Assignment</span>
                    <span className="font-medium">{grade.assignment}</span>
                  </div>
                )}
                {grade.totalMarks && (
                  <div className="flex justify-between col-span-2 border-t pt-2 mt-1">
                    <span className="font-medium">Total</span>
                    <span className="font-bold">{grade.totalMarks}</span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {(!semesterGrades || semesterGrades.length === 0) && (
        <div className="text-center py-12">
          <Award className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No grade records for this semester</p>
        </div>
      )}
    </div>
  );
}
