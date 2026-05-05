import { useNavigate } from "react-router";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Users, GraduationCap, Calendar, Award, CreditCard, MessageSquare, Shield } from "lucide-react";

const features = [
  { icon: BookOpen, title: "Academic Records", desc: "Complete course and grade management" },
  { icon: Users, title: "Student Management", desc: "Track all student information by year" },
  { icon: GraduationCap, title: "Attendance Tracking", desc: "Real-time attendance monitoring" },
  { icon: Calendar, title: "Event Calendar", desc: "Stay updated with campus events" },
  { icon: Award, title: "Grade Management", desc: "Comprehensive grade and GPA tracking" },
  { icon: CreditCard, title: "Fee Payments", desc: "Online payment and receipt management" },
  { icon: MessageSquare, title: "Messaging", desc: "Internal communication system" },
  { icon: Shield, title: "Secure Access", desc: "Role-based authentication and security" },
];

const yearCards = [
  { year: "1", title: "First Year", subtitle: "Freshman", color: "from-emerald-500 to-teal-600" },
  { year: "2", title: "Second Year", subtitle: "Sophomore", color: "from-blue-500 to-indigo-600" },
  { year: "3", title: "Third Year", subtitle: "Junior", color: "from-violet-500 to-purple-600" },
  { year: "4", title: "Fourth Year", subtitle: "Senior", color: "from-amber-500 to-orange-600" },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      {/* Hero Section */}
      <div className="relative h-[500px] lg:h-[600px] overflow-hidden">
        <img
          src="/images/hero-campus.jpg"
          alt="IPS Academy Campus"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-white px-4">
          <img src="/images/logo.png" alt="IPS Academy" className="w-24 h-24 mb-6 drop-shadow-lg" />
          <h1 className="text-4xl lg:text-6xl font-bold text-center mb-4 tracking-tight">
            IPS Academy
          </h1>
          <p className="text-lg lg:text-xl text-center text-white/90 max-w-2xl mb-8">
            College Management System - Your gateway to academic excellence
          </p>
          <div className="flex gap-4 flex-wrap justify-center">
            <Button
              size="lg"
              onClick={() => navigate("/login")}
              className="bg-white text-slate-900 hover:bg-white/90 font-semibold px-8"
            >
              Student Login
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => navigate("/login")}
              className="border-white text-white hover:bg-white/20 font-semibold px-8"
            >
              Faculty Login
            </Button>
          </div>
        </div>
      </div>

      {/* Year Selection */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-3">Select Your Academic Year</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Choose your current year of study to access personalized academic resources, 
            course materials, and year-specific announcements.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {yearCards.map((card) => (
            <Card
              key={card.year}
              className="group cursor-pointer overflow-hidden hover:shadow-xl transition-all duration-300 border-0 shadow-md"
              onClick={() => navigate("/login")}
            >
              <div className={`h-2 bg-gradient-to-r ${card.color}`} />
              <CardContent className="p-6 text-center">
                <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br ${card.color} flex items-center justify-center text-white text-2xl font-bold group-hover:scale-110 transition-transform`}>
                  {card.year}
                </div>
                <h3 className="text-lg font-semibold mb-1">{card.title}</h3>
                <p className="text-sm text-muted-foreground">{card.subtitle}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Features Grid */}
      <div className="bg-slate-50 dark:bg-slate-800/50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">Complete CMS Features</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Everything you need to manage your academic journey efficiently
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, idx) => (
              <Card key={idx} className="border-0 shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <feature.icon className="w-10 h-10 text-blue-600 mb-4" />
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Campus Gallery */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-3">Campus Facilities</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            World-class infrastructure for holistic learning
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { img: "/images/library.jpg", title: "Central Library", desc: "50,000+ books and digital resources" },
            { img: "/images/cs-lab.jpg", title: "Computer Labs", desc: "High-end computing facilities" },
            { img: "/images/auditorium.jpg", title: "Auditorium", desc: "1000+ seat modern auditorium" },
            { img: "/images/sports.jpg", title: "Sports Complex", desc: "Olympic-standard sports facilities" },
            { img: "/images/hero-campus.jpg", title: "Main Campus", desc: "Sprawling 50-acre green campus" },
            { img: "/images/student-male.jpg", title: "Student Life", desc: "Vibrant campus community" },
          ].map((item, idx) => (
            <Card key={idx} className="overflow-hidden border-0 shadow-md group">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <img src="/images/logo.png" alt="IPS Academy" className="w-16 h-16 mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">IPS Academy</h3>
          <p className="text-slate-400 mb-6">Empowering minds, shaping futures since 1995</p>
          <div className="flex justify-center gap-6 text-sm text-slate-400">
            <span>Admissions</span>
            <span>Programs</span>
            <span>Research</span>
            <span>Placements</span>
            <span>Contact</span>
          </div>
          <p className="text-xs text-slate-500 mt-8">
            &copy; 2025 IPS Academy. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
