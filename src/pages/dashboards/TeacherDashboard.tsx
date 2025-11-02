import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { useAuth } from '@/hooks/useAuth';
import { BookOpen, Calendar, Users, BarChart } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

type Student = {
  id: number;
  first_name: string;
  last_name: string;
  is_absent: number;
  hours: number;
};

type Stats = {
  totalStudents: number;
  attendanceRate: number;
  totalClasses: number;
  todaySessions: number;
};

export default function TeacherDashboard() {
  const { profile } = useAuth();
  const [students, setStudents] = useState<Student[]>([]);
  const [currentClass, setCurrentClass] = useState<'dev101' | 'dev102'>('dev101');
  const [hours, setHours] = useState<{ [key: number]: number }>({});
  const [stats, setStats] = useState<Stats>({
    totalStudents: 0,
    attendanceRate: 0,
    totalClasses: 0,
    todaySessions: 0
  });
  const [loading, setLoading] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);

  // Default API base points to your XAMPP server where the PHP endpoints are hosted
  const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost/smart-chrono-flow-main/server';

  async function loadStudents() {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/students.php?class=${currentClass}&date=${selectedDate}`);
      const data = await res.json();
      setStudents(data.students || []);
      if (data.stats) {
        setStats(data.stats);
      }
      // populate hours state from returned students
      const h: { [key: number]: number } = {};
      (data.students || []).forEach((s: Student) => { h[s.id] = s.hours || 0; });
      setHours(h);
    } catch (e) {
      console.error('Failed to load students', e);
    } finally {
      setLoading(false);
    }
  }

  async function toggleAbsence(studentId: number, makeAbsent: boolean) {
    try {
      await fetch(`${API_BASE}/api/toggle_absence.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          student_id: studentId, 
          is_absent: makeAbsent ? 1 : 0,
          date: selectedDate,
          student_table: currentClass,
          hours: hours[studentId] || 0
        }),
      });
      // Reload all data to get updated stats
      loadStudents();
    } catch (e) {
      console.error('toggle failed', e);
    }
  }

  useEffect(() => { loadStudents(); }, [currentClass, selectedDate]);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">
            Welcome, <span className="gradient-text">{profile?.first_name}</span>!
          </h1>
          <p className="text-muted-foreground">Teacher Dashboard</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
          <Card className="glass-strong shadow-elevation">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">My Classes</CardTitle>
              <BookOpen className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalClasses}</div>
              <p className="text-xs text-muted-foreground mt-1">Active classes</p>
            </CardContent>
          </Card>

          <Card className="glass-strong shadow-elevation">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Students</CardTitle>
              <Users className="h-4 w-4 text-secondary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalStudents}</div>
              <p className="text-xs text-muted-foreground mt-1">Total students</p>
            </CardContent>
          </Card>

          <Card className="glass-strong shadow-elevation">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Today's Sessions</CardTitle>
              <Calendar className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.todaySessions}</div>
              <p className="text-xs text-muted-foreground mt-1">Scheduled for today</p>
            </CardContent>
          </Card>

          <Card className="glass-strong shadow-elevation">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Attendance Rate</CardTitle>
              <BarChart className="h-4 w-4 text-secondary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.attendanceRate}%</div>
              <p className="text-xs text-muted-foreground mt-1">Average attendance</p>
            </CardContent>
          </Card>
        </div>

        <Card className="glass-strong shadow-elevation">
          <CardHeader>
            <CardTitle>Student Attendance Management</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mb-4 flex gap-4">
              <select 
                className="px-4 py-2 rounded-md glass-strong border-border bg-card/50 text-foreground hover:bg-muted/50 focus:outline-none focus:ring-2 focus:ring-ring"
                value={currentClass}
                onChange={(e) => setCurrentClass(e.target.value as 'dev101' | 'dev102')}
              >
                <option value="dev101">DEV 101</option>
                <option value="dev102">DEV 102</option>
              </select>
              
              <input 
                type="date"
                className="px-4 py-2 rounded-md glass-strong border-border bg-card/50 text-foreground hover:bg-muted/50 focus:outline-none focus:ring-2 focus:ring-ring"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
              />
            </div>

            {loading ? (
              <div className="flex items-center justify-center py-6">Loading students...</div>
            ) : (
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[100px]">ID</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Hours</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {students.map((student) => (
                      <TableRow key={student.id}>
                        <TableCell className="font-medium">{student.id}</TableCell>
                        <TableCell>{student.first_name} {student.last_name}</TableCell>
                        <TableCell>
                          <input
                            type="number"
                            min={0}
                            max={24}
                            className="w-20 px-2 py-1 rounded glass-strong border-border bg-card/50 text-foreground text-center hover:bg-muted/50 focus:outline-none focus:ring-2 focus:ring-ring"
                            value={hours[student.id] ?? 0}
                            onChange={(e) => {
                              const v = Math.max(0, Math.min(24, Number(e.target.value) || 0));
                              setHours(prev => ({ ...prev, [student.id]: v }));
                            }}
                          />
                        </TableCell>
                        <TableCell>
                          <Badge 
                            variant={student.is_absent ? "destructive" : "default"}
                          >
                            {student.is_absent ? 'Absent' : 'Present'}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button
                              onClick={() => toggleAbsence(student.id, false)}
                              variant={student.is_absent ? "outline" : "default"}
                              size="sm"
                            >
                              Mark Present
                            </Button>
                            <Button
                              onClick={() => toggleAbsence(student.id, true)}
                              variant={student.is_absent ? "destructive" : "outline"}
                              size="sm"
                            >
                              Mark Absent
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                    {students.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={5} className="text-center text-muted-foreground">
                          No students found in the database.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </main>

      <Footer />
    </div>
  );
}