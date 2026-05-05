import { getDb } from "../api/queries/connection";
import * as schema from "./schema";

async function seed() {
  const db = getDb();
  console.log("Seeding IPS Academy CMS database...");

  // ─── Courses ────────────────────────────────────────────────────────
  const courseData = [
    { code: "CS101", name: "Introduction to Programming", branch: "CSE" as const, year: "1" as const, semester: "1" as const, credits: 4, type: "theory" as const, description: "Fundamentals of programming using C language" },
    { code: "CS102", name: "Data Structures", branch: "CSE" as const, year: "1" as const, semester: "2" as const, credits: 4, type: "theory" as const, description: "Arrays, linked lists, stacks, queues, trees, and graphs" },
    { code: "CS201", name: "Object Oriented Programming", branch: "CSE" as const, year: "2" as const, semester: "3" as const, credits: 4, type: "theory" as const, description: "OOP concepts using Java" },
    { code: "CS202", name: "Database Management Systems", branch: "CSE" as const, year: "2" as const, semester: "4" as const, credits: 4, type: "theory" as const, description: "Relational databases, SQL, normalization" },
    { code: "CS301", name: "Operating Systems", branch: "CSE" as const, year: "3" as const, semester: "5" as const, credits: 4, type: "theory" as const, description: "Process management, memory management, file systems" },
    { code: "CS302", name: "Computer Networks", branch: "CSE" as const, year: "3" as const, semester: "6" as const, credits: 4, type: "theory" as const, description: "OSI model, TCP/IP, routing protocols" },
    { code: "CS401", name: "Artificial Intelligence", branch: "CSE" as const, year: "4" as const, semester: "7" as const, credits: 3, type: "elective" as const, description: "Machine learning, neural networks, NLP" },
    { code: "CS402", name: "Cloud Computing", branch: "CSE" as const, year: "4" as const, semester: "8" as const, credits: 3, type: "elective" as const, description: "AWS, Azure, distributed systems" },
    { code: "IT101", name: "Web Technologies", branch: "IT" as const, year: "2" as const, semester: "3" as const, credits: 3, type: "practical" as const, description: "HTML, CSS, JavaScript, React" },
    { code: "IT201", name: "Information Security", branch: "IT" as const, year: "3" as const, semester: "5" as const, credits: 4, type: "theory" as const, description: "Cryptography, network security, ethical hacking" },
    { code: "ECE101", name: "Digital Electronics", branch: "ECE" as const, year: "1" as const, semester: "1" as const, credits: 4, type: "theory" as const, description: "Logic gates, flip-flops, counters" },
    { code: "ME101", name: "Engineering Mechanics", branch: "ME" as const, year: "1" as const, semester: "1" as const, credits: 4, type: "theory" as const, description: "Statics and dynamics" },
  ];

  for (const course of courseData) {
    await db.insert(schema.courses).values(course).onDuplicateKeyUpdate({ set: course });
  }
  console.log(`Inserted ${courseData.length} courses`);

  // ─── Events ─────────────────────────────────────────────────────────
  const eventData = [
    { title: "End Semester Examination", description: "Final examinations for all courses", eventType: "exam" as const, startDate: new Date("2025-05-15"), endDate: new Date("2025-05-30"), location: "Examination Hall", year: "ALL" as const },
    { title: "Summer Vacation", description: "Summer break for all students", eventType: "holiday" as const, startDate: new Date("2025-06-01"), endDate: new Date("2025-07-15"), year: "ALL" as const },
    { title: "Technical Fest 2025", description: "Annual technical festival with workshops and competitions", eventType: "activity" as const, startDate: new Date("2025-03-20"), endDate: new Date("2025-03-22"), location: "Main Campus", year: "ALL" as const },
    { title: "Placement Drive - TCS", description: "TCS campus recruitment drive", eventType: "other" as const, startDate: new Date("2025-04-10"), location: "Auditorium", year: "4" as const },
    { title: "Mid Semester Exam", description: "Mid-term examinations", eventType: "exam" as const, startDate: new Date("2025-03-01"), endDate: new Date("2025-03-10"), year: "ALL" as const },
    { title: "Faculty Meeting", description: "Monthly faculty coordination meeting", eventType: "meeting" as const, startDate: new Date("2025-02-28"), startTime: "14:00", endTime: "16:00", location: "Conference Room", year: "ALL" as const },
    { title: "Project Submission Deadline", description: "Final year project submission", eventType: "deadline" as const, startDate: new Date("2025-04-30"), year: "4" as const },
    { title: "Sports Day", description: "Annual sports competition", eventType: "activity" as const, startDate: new Date("2025-02-15"), location: "Sports Ground", year: "ALL" as const },
  ];

  for (const event of eventData) {
    await db.insert(schema.events).values(event).onDuplicateKeyUpdate({ set: event });
  }
  console.log(`Inserted ${eventData.length} events`);

  // ─── Announcements ──────────────────────────────────────────────────
  const announcementData = [
    { title: "Exam Schedule Released", content: "The end semester examination schedule has been released. Please check the academic calendar for details. All students are advised to report 30 minutes before the exam time.", category: "exam" as const, priority: "high" as const, year: "ALL" as const },
    { title: "Fee Payment Deadline Extended", content: "The last date for fee payment has been extended to March 31, 2025. Students who have not yet paid their fees are requested to do so at the earliest to avoid late payment charges.", category: "academic" as const, priority: "medium" as const, year: "ALL" as const },
    { title: "Campus Placement Drive", content: "Infosys will be conducting a campus placement drive on March 25, 2025. Eligible students from final year are required to register before March 20.", category: "placement" as const, priority: "high" as const, year: "4" as const },
    { title: "Library Timing Change", content: "The central library will now remain open from 8:00 AM to 10:00 PM on all working days. Sunday timing is 10:00 AM to 5:00 PM.", category: "general" as const, priority: "low" as const, year: "ALL" as const },
    { title: "Technical Fest Registration Open", content: "Registration for Technical Fest 2025 is now open. Students can register online through the student portal. Last date for registration is March 15, 2025.", category: "academic" as const, priority: "medium" as const, year: "ALL" as const },
    { title: "Holiday Notice - Republic Day", content: "The college will remain closed on January 26, 2025 on account of Republic Day.", category: "general" as const, priority: "low" as const, year: "ALL" as const },
    { title: "COVID-19 Safety Guidelines", content: "All students are required to follow COVID-19 safety protocols. Masks are mandatory in classrooms and common areas.", category: "urgent" as const, priority: "high" as const, year: "ALL" as const },
    { title: "Sports Team Selection", content: "Trials for the college cricket and football teams will be held on February 10, 2025. Interested students should report to the sports department.", category: "sports" as const, priority: "medium" as const, year: "ALL" as const },
  ];

  for (const ann of announcementData) {
    await db.insert(schema.announcements).values(ann).onDuplicateKeyUpdate({ set: ann });
  }
  console.log(`Inserted ${announcementData.length} announcements`);

  // ─── Messages ───────────────────────────────────────────────────────
  const messageData = [
    { senderId: 1, receiverId: 2, subject: "Welcome to IPS Academy", content: "Welcome! Please complete your profile setup and review the student handbook.", isRead: true },
    { senderId: 2, receiverId: 1, subject: "Profile Updated", content: "I have updated my profile. Please verify the details.", isRead: false },
    { senderId: 1, receiverId: 3, subject: "Exam Preparation", content: "The mid-semester exams are approaching. Please ensure all study materials are available.", isRead: false },
    { senderId: 3, receiverId: 1, subject: "Fee Payment Query", content: "I have a question regarding the hostel fee payment. Can we schedule a meeting?", isRead: true },
    { senderId: 1, receiverId: 2, subject: "Library Book Return", content: "Please return the borrowed library books before the due date to avoid penalties.", isRead: false },
  ];

  for (const msg of messageData) {
    await db.insert(schema.messages).values(msg).onDuplicateKeyUpdate({ set: msg });
  }
  console.log(`Inserted ${messageData.length} messages`);

  // ─── Attendance ─────────────────────────────────────────────────────
  const attendanceData = [];
  const statuses = ["present", "present", "present", "absent", "late", "excused"] as const;
  const today = new Date();

  for (let studentId = 1; studentId <= 4; studentId++) {
    for (let courseId = 1; courseId <= 5; courseId++) {
      for (let day = 0; day < 30; day++) {
        const date = new Date(today);
        date.setDate(date.getDate() - day);
        attendanceData.push({
          studentId,
          courseId,
          date: new Date(date.toISOString().split("T")[0]),
          status: statuses[Math.floor(Math.random() * statuses.length)],
          markedBy: 1,
          remarks: Math.random() > 0.9 ? "Medical leave" : undefined,
        });
      }
    }
  }

  // Batch insert attendance
  for (let i = 0; i < attendanceData.length; i += 100) {
    const batch = attendanceData.slice(i, i + 100);
    await db.insert(schema.attendance).values(batch);
  }
  console.log(`Inserted ${attendanceData.length} attendance records`);

  // ─── Grades ─────────────────────────────────────────────────────────
  const gradeData = [
    { studentId: 1, courseId: 1, semester: "1" as const, internal1: "18", internal2: "19", internal3: "17", assignment: "9", midTerm: "35", finalExam: "65", totalMarks: "163", grade: "A", gradePoint: "8.5", result: "pass" as const, academicYear: "2024-25" },
    { studentId: 1, courseId: 2, semester: "2" as const, internal1: "16", internal2: "18", internal3: "17", assignment: "8", midTerm: "32", finalExam: "60", totalMarks: "151", grade: "A", gradePoint: "8.0", result: "pass" as const, academicYear: "2024-25" },
    { studentId: 1, courseId: 3, semester: "3" as const, internal1: "17", internal2: "16", internal3: "18", assignment: "9", midTerm: "34", finalExam: "62", totalMarks: "156", grade: "A", gradePoint: "8.2", result: "pass" as const, academicYear: "2024-25" },
    { studentId: 1, courseId: 4, semester: "4" as const, internal1: "15", internal2: "14", internal3: "16", assignment: "7", midTerm: "30", finalExam: "55", totalMarks: "137", grade: "B", gradePoint: "7.0", result: "pass" as const, academicYear: "2024-25" },
    { studentId: 1, courseId: 5, semester: "5" as const, internal1: "19", internal2: "18", internal3: "19", assignment: "10", midTerm: "38", result: "pending" as const, academicYear: "2024-25" },
    { studentId: 2, courseId: 1, semester: "1" as const, internal1: "14", internal2: "15", internal3: "13", assignment: "7", midTerm: "28", finalExam: "52", totalMarks: "129", grade: "B", gradePoint: "6.5", result: "pass" as const, academicYear: "2024-25" },
    { studentId: 2, courseId: 2, semester: "2" as const, internal1: "12", internal2: "14", internal3: "11", assignment: "6", midTerm: "25", finalExam: "48", totalMarks: "116", grade: "C", gradePoint: "5.5", result: "pass" as const, academicYear: "2024-25" },
    { studentId: 3, courseId: 1, semester: "1" as const, internal1: "20", internal2: "20", internal3: "19", assignment: "10", midTerm: "40", finalExam: "72", totalMarks: "181", grade: "A+", gradePoint: "9.5", result: "pass" as const, academicYear: "2024-25" },
  ];

  for (const grade of gradeData) {
    await db.insert(schema.grades).values(grade).onDuplicateKeyUpdate({ set: grade });
  }
  console.log(`Inserted ${gradeData.length} grade records`);

  // ─── Payments ───────────────────────────────────────────────────────
  const paymentData = [
    { studentId: 1, transactionId: "TXN2025001", feeType: "tuition" as const, amount: "45000.00", paymentMethod: "online" as const, status: "completed" as const, description: "Annual tuition fee - 1st installment", paidAt: new Date("2025-01-15") },
    { studentId: 1, transactionId: "TXN2025002", feeType: "tuition" as const, amount: "45000.00", paymentMethod: "online" as const, status: "completed" as const, description: "Annual tuition fee - 2nd installment", paidAt: new Date("2025-02-15") },
    { studentId: 1, transactionId: "TXN2025003", feeType: "exam" as const, amount: "2500.00", paymentMethod: "upi" as const, status: "completed" as const, description: "End semester examination fee", paidAt: new Date("2025-03-01") },
    { studentId: 1, transactionId: "TXN2025004", feeType: "library" as const, amount: "1500.00", paymentMethod: "online" as const, status: "pending" as const, description: "Library membership fee" },
    { studentId: 1, transactionId: "TXN2025005", feeType: "hostel" as const, amount: "35000.00", paymentMethod: "online" as const, status: "pending" as const, description: "Hostel fee for academic year 2024-25" },
    { studentId: 2, transactionId: "TXN2025006", feeType: "tuition" as const, amount: "45000.00", paymentMethod: "cash" as const, status: "completed" as const, description: "Annual tuition fee", paidAt: new Date("2025-01-20") },
    { studentId: 2, transactionId: "TXN2025007", feeType: "exam" as const, amount: "2500.00", paymentMethod: "upi" as const, status: "completed" as const, description: "Examination fee", paidAt: new Date("2025-02-28") },
    { studentId: 3, transactionId: "TXN2025008", feeType: "tuition" as const, amount: "45000.00", paymentMethod: "online" as const, status: "completed" as const, description: "Annual tuition fee", paidAt: new Date("2025-01-10") },
    { studentId: 3, transactionId: "TXN2025009", feeType: "transport" as const, amount: "12000.00", paymentMethod: "cheque" as const, status: "completed" as const, description: "Transport fee", paidAt: new Date("2025-01-12") },
    { studentId: 4, transactionId: "TXN2025010", feeType: "tuition" as const, amount: "45000.00", paymentMethod: "online" as const, status: "failed" as const, description: "Annual tuition fee - Payment failed" },
  ];

  for (const payment of paymentData) {
    await db.insert(schema.payments).values(payment).onDuplicateKeyUpdate({ set: payment });
  }
  console.log(`Inserted ${paymentData.length} payment records`);

  console.log("Seeding complete!");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed error:", err);
  process.exit(1);
});
