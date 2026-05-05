import { useAuth } from "@/hooks/useAuth";
import { trpc } from "@/providers/trpc";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { UserCircle, BookOpen, CalendarCheck, Award, CreditCard, Mail, Phone, MapPin, Droplet, Users } from "lucide-react";

export default function Profile() {
  const { user } = useAuth();
  const { data: student } = trpc.student.me.useQuery();
  const { data: faculty } = trpc.faculty.me.useQuery();
  const { data: attendanceStats } = trpc.attendance.stats.useQuery(
    { studentId: student?.id || 0 },
    { enabled: !!student }
  );
  const { data: gradeStats } = trpc.grade.stats.useQuery(
    { studentId: student?.id || 0 },
    { enabled: !!student }
  );
  const { data: paymentStats } = trpc.payment.stats.useQuery(
    { studentId: student?.id || 0 },
    { enabled: !!student }
  );

  const isStudent = !!student;
  const profile = isStudent ? student : faculty;

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold">My Profile</h1>
        <p className="text-muted-foreground">Your personal and academic information</p>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-6 items-start">
            <Avatar className="w-24 h-24 border-4 border-blue-100 dark:border-blue-900">
              {user?.avatar ? <AvatarImage src={user.avatar} /> : null}
              <AvatarFallback className="text-2xl font-bold bg-gradient-to-br from-blue-500 to-indigo-600 text-white">
                {user?.name?.charAt(0).toUpperCase() || "U"}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h2 className="text-xl font-bold">{user?.name || "User"}</h2>
              <p className="text-muted-foreground">{user?.email}</p>
              <div className="flex gap-2 mt-3 flex-wrap">
                <Badge variant="secondary" className="capitalize">{user?.role}</Badge>
                {isStudent && (
                  <>
                    <Badge variant="outline">Year {student.year}</Badge>
                    <Badge variant="outline">{student.branch}</Badge>
                    <Badge variant="outline">{student.section}</Badge>
                  </>
                )}
                {faculty && (
                  <>
                    <Badge variant="outline">{faculty.department}</Badge>
                    <Badge variant="outline">{faculty.designation}</Badge>
                  </>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {isStudent && student && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <UserCircle className="w-4 h-4" />
                  Personal Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3">
                  <BookOpen className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Roll Number</p>
                    <p className="font-medium">{student.rollNo}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <BookOpen className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Enrollment Number</p>
                    <p className="font-medium">{student.enrollmentNo}</p>
                  </div>
                </div>
                {student.phone && (
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Phone</p>
                      <p className="font-medium">{student.phone}</p>
                    </div>
                  </div>
                )}
                {student.bloodGroup && (
                  <div className="flex items-center gap-3">
                    <Droplet className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Blood Group</p>
                      <p className="font-medium">{student.bloodGroup}</p>
                    </div>
                  </div>
                )}
                {student.dateOfBirth && (
                  <div className="flex items-center gap-3">
                    <CalendarCheck className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Date of Birth</p>
                      <p className="font-medium">{new Date(student.dateOfBirth).toLocaleDateString()}</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  Guardian Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {student.guardianName && (
                  <div className="flex items-center gap-3">
                    <UserCircle className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Guardian Name</p>
                      <p className="font-medium">{student.guardianName}</p>
                    </div>
                  </div>
                )}
                {student.guardianPhone && (
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Guardian Phone</p>
                      <p className="font-medium">{student.guardianPhone}</p>
                    </div>
                  </div>
                )}
                {student.address && (
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Address</p>
                      <p className="font-medium">{student.address}</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                    <CalendarCheck className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Attendance</p>
                    <p className="text-lg font-bold">{attendanceStats?.percentage || 0}%</p>
                  </div>
                </div>
                <Progress value={attendanceStats?.percentage || 0} className="h-1.5 mt-3" />
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                    <Award className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">GPA</p>
                    <p className="text-lg font-bold">{gradeStats?.avgGradePoint || "N/A"}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                    <CreditCard className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Fees Status</p>
                    <p className="text-lg font-bold">{paymentStats?.pending || 0} pending</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </>
      )}

      {faculty && (
        <Card>
          <CardContent className="p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <BookOpen className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Employee ID</p>
                  <p className="font-medium">{faculty.employeeId}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Users className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Department</p>
                  <p className="font-medium">{faculty.department}</p>
                </div>
              </div>
              {faculty.qualification && (
                <div className="flex items-center gap-3">
                  <Award className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Qualification</p>
                    <p className="font-medium">{faculty.qualification}</p>
                  </div>
                </div>
              )}
              {faculty.experience && (
                <div className="flex items-center gap-3">
                  <CalendarCheck className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Experience</p>
                    <p className="font-medium">{faculty.experience} years</p>
                  </div>
                </div>
              )}
              {faculty.phone && (
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <p className="font-medium">{faculty.phone}</p>
                  </div>
                </div>
              )}
              {faculty.joiningDate && (
                <div className="flex items-center gap-3">
                  <CalendarCheck className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Joining Date</p>
                    <p className="font-medium">{new Date(faculty.joiningDate).toLocaleDateString()}</p>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
