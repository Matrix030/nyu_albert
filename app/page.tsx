'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { 
  BookOpen, 
  Calendar, 
  CreditCard, 
  GraduationCap, 
  Home, 
  User, 
  Search, 
  Plus, 
  CheckCircle2, 
  AlertCircle,
  Download,
  Book,
  Clock,
  MapPin,
  Bell,
  Users,
  ExternalLink,
  Filter,
  ChevronDown,
  ChevronUp,
  BookmarkPlus
} from 'lucide-react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Checkbox } from '@/components/ui/checkbox'

const enrolledCourses = [
  {
    id: 1,
    code: 'CS-GY 6923',
    name: 'Machine Learning',
    credits: '3',
    instructor: 'Fergus, Rob',
    mode: 'In-Person',
    location: '370 Jay St Room 650, Brooklyn Campus',
    time: '3:00 PM - 5:30 PM',
    day: 'Mo / We',
    dates: '1/20/2026 - 5/5/2026',
    status: 'enrolled'
  },
  {
    id: 2,
    code: 'CS-GY 6543',
    name: 'Human-Computer Interaction',
    credits: '3',
    instructor: 'Lutzky, Michael',
    mode: 'Online',
    location: 'Online',
    time: '6:00 PM - 8:30 PM',
    day: 'Tu',
    dates: '1/20/2026 - 5/5/2026',
    status: 'enrolled'
  },
  {
    id: 3,
    code: 'CS-GY 6083',
    name: 'Software Engineering',
    credits: '3',
    instructor: 'Raj, Anita',
    mode: 'In-Person',
    location: '370 Jay St Room 325, Brooklyn Campus',
    time: '10:00 AM - 12:30 PM',
    day: 'We / Fr',
    dates: '1/20/2026 - 5/5/2026',
    status: 'enrolled'
  }
]

const availableCourses = [
  {
    id: 1,
    classNumber: '6342',
    code: 'CS-GY 997X',
    name: 'MS Thesis in Computer Science',
    section: 'BK01',
    credits: '3-6',
    instructor: 'Chromanska, Anna',
    mode: 'Independent Studies',
    component: 'Research',
    location: 'Brooklyn Campus',
    time: 'No Room Required Room',
    day: 'TBA',
    dates: '01/20/2026 - 05/05/2026',
    status: 'open',
    enrolled: 12,
    capacity: 25,
    waitlist: 0,
    description: 'Exceptional students may elect to write a master\'s thesis for which no more than 6 credits may be earned toward the degree. Such research should demonstrate adequately the student\'s proficiency in the subject material. Also required: oral thesis defense before at least three professors, plus a formal, bound thesis volume. Thesis registration must be maintained if Prerequisite: Graduate status and satisfactory grades in prescribed courses.',
    grading: 'Satisfactory/Unsatisfactory',
    consent: 'Requires Department Consent',
    syllabus: 'https://example.com/syllabus/cs997x'
  },
  {
    id: 2,
    classNumber: '6343',
    code: 'CS-GY 997X',
    name: 'MS Thesis in Computer Science',
    section: 'BK02',
    credits: '3-6',
    instructor: 'Chromanska, Anna',
    mode: 'Independent Studies',
    component: 'Research',
    location: 'Brooklyn Campus',
    time: 'No Room Required Room',
    day: 'TBA',
    dates: '01/20/2026 - 05/05/2026',
    status: 'open',
    enrolled: 8,
    capacity: 25,
    waitlist: 0,
    description: 'Exceptional students may elect to write a master\'s thesis for which no more than 6 credits may be earned toward the degree. Such research should demonstrate adequately the student\'s proficiency in the subject material.',
    grading: 'Satisfactory/Unsatisfactory',
    consent: 'Requires Department Consent',
    syllabus: null
  },
  {
    id: 3,
    classNumber: '5821',
    code: 'CS-GY 6763',
    name: 'Deep Learning',
    section: 'BK01',
    credits: '3',
    instructor: 'LeCun, Yann',
    mode: 'In-Person',
    component: 'Lecture',
    location: '370 Jay St Room 450, Brooklyn Campus',
    time: '6:00 PM - 8:30 PM',
    day: 'Tu',
    dates: '01/20/2026 - 05/05/2026',
    status: 'open',
    enrolled: 42,
    capacity: 50,
    waitlist: 0,
    description: 'This course covers the fundamentals of deep learning and neural networks. Topics include convolutional neural networks, recurrent neural networks, transformers, and modern architectures. Students will implement state-of-the-art models and work on real-world projects.',
    grading: 'Graded',
    consent: 'No Special Consent Required',
    syllabus: 'https://example.com/syllabus/cs6763'
  },
  {
    id: 4,
    classNumber: '5822',
    code: 'CS-GY 6923',
    name: 'Machine Learning',
    section: 'BK01',
    credits: '3',
    instructor: 'Fergus, Rob',
    mode: 'In-Person',
    component: 'Lecture',
    location: '370 Jay St Room 450, Brooklyn Campus',
    time: '3:00 PM - 5:30 PM',
    day: 'We',
    dates: '01/20/2026 - 05/05/2026',
    status: 'waitlist',
    enrolled: 50,
    capacity: 50,
    waitlist: 8,
    description: 'Introduction to machine learning covering supervised learning, unsupervised learning, and reinforcement learning. Topics include linear regression, logistic regression, neural networks, support vector machines, decision trees, clustering, and dimensionality reduction.',
    grading: 'Graded',
    consent: 'No Special Consent Required',
    syllabus: 'https://example.com/syllabus/cs6923'
  },
  {
    id: 5,
    classNumber: '5823',
    code: 'CS-GY 9223',
    name: 'Advanced Algorithms',
    section: 'BK01',
    credits: '3',
    instructor: 'Subramanian, Siddharth',
    mode: 'Online',
    component: 'Lecture',
    location: 'Online',
    time: '6:00 PM - 8:30 PM',
    day: 'Mo',
    dates: '01/20/2026 - 05/05/2026',
    status: 'closed',
    enrolled: 30,
    capacity: 30,
    waitlist: 15,
    description: 'Advanced topics in algorithm design and analysis. Covers dynamic programming, graph algorithms, network flow, approximation algorithms, randomized algorithms, and computational complexity.',
    grading: 'Graded',
    consent: 'No Special Consent Required',
    syllabus: null
  },
  {
    id: 6,
    classNumber: '5824',
    code: 'CS-GY 6313',
    name: 'Computer Vision',
    section: 'BK01',
    credits: '3',
    instructor: 'Bregler, Chris',
    mode: 'Hybrid',
    component: 'Lecture',
    location: '370 Jay St Room 413, Brooklyn Campus',
    time: '6:00 PM - 8:30 PM',
    day: 'Th',
    dates: '01/20/2026 - 05/05/2026',
    status: 'open',
    enrolled: 28,
    capacity: 45,
    waitlist: 0,
    description: 'Introduction to computer vision covering image processing, feature detection, object recognition, 3D reconstruction, and deep learning for vision. Students will implement classic and modern vision algorithms.',
    grading: 'Graded',
    consent: 'No Special Consent Required',
    syllabus: 'https://example.com/syllabus/cs6313'
  }
]

export default function AlbertDashboard() {
  const [activeTab, setActiveTab] = useState('search-courses')
  const [showFilters, setShowFilters] = useState(true)
  const [expandedCourse, setExpandedCourse] = useState<number | null>(null)
  const [searchQuery, setSearchQuery] = useState('')

  const getStatusBadge = (course: typeof availableCourses[0]) => {
    if (course.status === 'open') {
      return (
        <Badge className="bg-green-500/10 text-green-700 border-green-500/20 hover:bg-green-500/20">
          <CheckCircle2 className="mr-1 h-3 w-3" />
          Open
        </Badge>
      )
    } else if (course.status === 'waitlist') {
      return (
        <Badge className="bg-amber-500/10 text-amber-700 border-amber-500/20 hover:bg-amber-500/20">
          <AlertCircle className="mr-1 h-3 w-3" />
          Wait List
        </Badge>
      )
    } else {
      return (
        <Badge variant="destructive" className="bg-red-500/10 text-red-700 border-red-500/20 hover:bg-red-500/20">
          Closed
        </Badge>
      )
    }
  }

  const getCapacityColor = (enrolled: number, capacity: number) => {
    const percentage = (enrolled / capacity) * 100
    if (percentage >= 90) return 'text-red-600 font-semibold'
    if (percentage >= 70) return 'text-amber-600 font-semibold'
    return 'text-green-600'
  }

  const getModeBadge = (mode: string) => {
    if (mode === 'Online') {
      return <Badge variant="secondary" className="bg-blue-500/10 text-blue-700 border-blue-500/20">Online</Badge>
    } else if (mode === 'In-Person') {
      return <Badge variant="outline" className="border-violet-500/50">In-Person</Badge>
    } else if (mode === 'Hybrid') {
      return <Badge variant="outline" className="border-purple-500/50 text-purple-700">Hybrid</Badge>
    }
    return <Badge variant="outline">{mode}</Badge>
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-primary text-primary-foreground shadow-sm">
        <div className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/20 backdrop-blur-sm">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-lg font-semibold">NYU Albert</h1>
                <p className="text-xs text-primary-foreground/80">Student Portal</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-white/10">
              <Bell className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-3 rounded-lg bg-white/10 backdrop-blur-sm px-4 py-2">
              <User className="h-4 w-4" />
              <div className="text-sm">
                <p className="font-medium">Rishikesh Gharat</p>
              </div>
            </div>
            <Button variant="ghost" size="sm" className="text-primary-foreground hover:bg-white/10 border border-white/20">
              Log Out
            </Button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="sticky top-16 h-[calc(100vh-4rem)] w-64 border-r bg-card">
          <nav className="space-y-1 p-4">
            <Button 
              variant={activeTab === 'home' ? 'secondary' : 'ghost'} 
              className="w-full justify-start gap-3" 
              size="lg"
              onClick={() => setActiveTab('home')}
            >
              <Home className="h-5 w-5" />
              Home
            </Button>
            <Button 
              variant={activeTab === 'search-courses' ? 'secondary' : 'ghost'} 
              className="w-full justify-start gap-3" 
              size="lg"
              onClick={() => setActiveTab('search-courses')}
            >
              <Search className="h-5 w-5" />
              Search Courses
            </Button>
            <Button 
              variant={activeTab === 'my-courses' ? 'secondary' : 'ghost'} 
              className="w-full justify-start gap-3" 
              size="lg"
              onClick={() => setActiveTab('my-courses')}
            >
              <BookOpen className="h-5 w-5" />
              My Courses
            </Button>
            <Button variant="ghost" className="w-full justify-start gap-3" size="lg">
              <GraduationCap className="h-5 w-5" />
              Grades & Transcripts
            </Button>
            <Button variant="ghost" className="w-full justify-start gap-3" size="lg">
              <CreditCard className="h-5 w-5" />
              Finances
            </Button>
            <Button variant="ghost" className="w-full justify-start gap-3" size="lg">
              <User className="h-5 w-5" />
              Personal Info
            </Button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 bg-muted/30">
          {activeTab === 'home' && (
            <div className="p-6 space-y-6">
              {/* Student Info Banner */}
              <Card className="bg-gradient-to-r from-violet-500 to-purple-600 text-white border-0">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <h2 className="text-2xl font-bold mb-2">Welcome back, Rishikesh!</h2>
                      <p className="text-white/90 mb-4">Spring 2026 Semester</p>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-white/70 text-xs">Student ID</p>
                          <p className="font-semibold">N12485937</p>
                        </div>
                        <div>
                          <p className="text-white/70 text-xs">Program</p>
                          <p className="font-semibold">MS Computer Science</p>
                        </div>
                        <div>
                          <p className="text-white/70 text-xs">School</p>
                          <p className="font-semibold">Tandon Engineering</p>
                        </div>
                        <div>
                          <p className="text-white/70 text-xs">Credits This Term</p>
                          <p className="font-semibold">9 Credits</p>
                        </div>
                      </div>
                    </div>
                    <GraduationCap className="h-16 w-16 opacity-20" />
                  </div>
                </CardContent>
              </Card>

              {/* Quick Stats */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <Card className="border-l-4 border-l-violet-500">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">To Do</CardTitle>
                    <AlertCircle className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">0</div>
                    <p className="text-xs text-muted-foreground">No pending tasks</p>
                  </CardContent>
                </Card>
                <Card className="border-l-4 border-l-amber-500">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Holds</CardTitle>
                    <AlertCircle className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">0</div>
                    <p className="text-xs text-muted-foreground">No active holds</p>
                  </CardContent>
                </Card>
                <Card className="border-l-4 border-l-blue-500">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Enrollment</CardTitle>
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-sm font-medium">No appointment assigned</div>
                    <p className="text-xs text-muted-foreground">Check back later</p>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Course Schedule */}
                <div className="lg:col-span-2 space-y-6">
                  <Card>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle>My Class Schedule</CardTitle>
                          <CardDescription>Spring 2026 - Enrolled Courses</CardDescription>
                        </div>
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4 mr-2" />
                          Export
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {enrolledCourses.map((course) => (
                          <div key={course.id} className="border rounded-lg p-4 hover:border-violet-500/50 transition-colors">
                            <div className="flex items-start justify-between mb-3">
                              <div>
                                <div className="flex items-center gap-2 mb-1">
                                  <h3 className="font-semibold text-base">{course.code}</h3>
                                  <Badge variant="secondary" className="text-xs">{course.credits}</Badge>
                                  {getModeBadge(course.mode)}
                                </div>
                                <p className="text-sm text-muted-foreground mb-2">{course.name}</p>
                              </div>
                            </div>
                            <div className="grid grid-cols-2 gap-3 text-sm">
                              <div className="flex items-center gap-2 text-muted-foreground">
                                <User className="h-4 w-4" />
                                <span>{course.instructor}</span>
                              </div>
                              <div className="flex items-center gap-2 text-muted-foreground">
                                <Clock className="h-4 w-4" />
                                <span>{course.day} {course.time}</span>
                              </div>
                              <div className="flex items-center gap-2 text-muted-foreground">
                                <MapPin className="h-4 w-4" />
                                <span className="truncate">{course.location}</span>
                              </div>
                              <div className="flex items-center gap-2 text-muted-foreground">
                                <Calendar className="h-4 w-4" />
                                <span>{course.dates}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                        
                        {enrolledCourses.length === 0 && (
                          <div className="text-center py-8 text-muted-foreground">
                            <BookOpen className="h-12 w-12 mx-auto mb-3 opacity-20" />
                            <p>No enrolled courses yet</p>
                            <Button 
                              className="mt-4" 
                              variant="outline"
                              onClick={() => setActiveTab('search-courses')}
                            >
                              <Plus className="h-4 w-4 mr-2" />
                              Add Courses
                            </Button>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Quick Actions */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Quick Actions</CardTitle>
                      <CardDescription>Frequently used features</CardDescription>
                    </CardHeader>
                    <CardContent className="grid gap-3 md:grid-cols-3">
                      <Button 
                        className="h-auto flex-col gap-2 p-4" 
                        variant="outline"
                        onClick={() => setActiveTab('search-courses')}
                      >
                        <Search className="h-6 w-6 text-violet-600" />
                        <span className="text-sm font-semibold">Search Courses</span>
                      </Button>
                      <Button 
                        className="h-auto flex-col gap-2 p-4" 
                        variant="outline"
                      >
                        <Download className="h-6 w-6 text-violet-600" />
                        <span className="text-sm font-semibold">Download Calendar</span>
                      </Button>
                      <Button 
                        className="h-auto flex-col gap-2 p-4" 
                        variant="outline"
                      >
                        <Book className="h-6 w-6 text-violet-600" />
                        <span className="text-sm font-semibold">Bookstore</span>
                      </Button>
                    </CardContent>
                  </Card>
                </div>

                {/* Sidebar - Calendar & Important Dates */}
                <div className="space-y-6">
                  {/* Mini Calendar */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Important Dates</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex gap-3 p-3 rounded-lg bg-violet-500/10 border border-violet-500/20">
                          <div className="flex flex-col items-center justify-center bg-violet-600 text-white rounded-lg p-2 min-w-[48px]">
                            <span className="text-xs font-medium">JAN</span>
                            <span className="text-xl font-bold">20</span>
                          </div>
                          <div className="flex-1">
                            <p className="font-semibold text-sm">Classes Begin</p>
                            <p className="text-xs text-muted-foreground">Spring 2026 semester starts</p>
                          </div>
                        </div>

                        <div className="flex gap-3 p-3 rounded-lg bg-muted">
                          <div className="flex flex-col items-center justify-center bg-primary text-white rounded-lg p-2 min-w-[48px]">
                            <span className="text-xs font-medium">FEB</span>
                            <span className="text-xl font-bold">03</span>
                          </div>
                          <div className="flex-1">
                            <p className="font-semibold text-sm">Add/Drop Deadline</p>
                            <p className="text-xs text-muted-foreground">Last day to modify courses</p>
                          </div>
                        </div>

                        <div className="flex gap-3 p-3 rounded-lg bg-muted">
                          <div className="flex flex-col items-center justify-center bg-primary text-white rounded-lg p-2 min-w-[48px]">
                            <span className="text-xs font-medium">MAR</span>
                            <span className="text-xl font-bold">17</span>
                          </div>
                          <div className="flex-1">
                            <p className="font-semibold text-sm">Spring Break</p>
                            <p className="text-xs text-muted-foreground">No classes this week</p>
                          </div>
                        </div>

                        <div className="flex gap-3 p-3 rounded-lg bg-muted">
                          <div className="flex flex-col items-center justify-center bg-primary text-white rounded-lg p-2 min-w-[48px]">
                            <span className="text-xs font-medium">MAY</span>
                            <span className="text-xl font-bold">05</span>
                          </div>
                          <div className="flex-1">
                            <p className="font-semibold text-sm">Last Day of Classes</p>
                            <p className="text-xs text-muted-foreground">Semester ends</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Exam Schedule Preview */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Upcoming Exams</CardTitle>
                      <CardDescription className="text-xs">Final exam schedule</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="p-3 rounded-lg border hover:border-violet-500/40 transition-colors">
                        <div className="flex items-center justify-between mb-1">
                          <p className="font-semibold text-sm">CS-GY 6923</p>
                          <Badge variant="outline" className="text-xs border-violet-500/40 text-violet-700">Final</Badge>
                        </div>
                        <p className="text-xs text-muted-foreground mb-2">Machine Learning</p>
                        <div className="space-y-1 text-xs text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <Calendar className="h-3 w-3" />
                            <span>May 7, 2026</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="h-3 w-3" />
                            <span>3:00 PM - 5:00 PM</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="h-3 w-3" />
                            <span>Room 650, Jay St</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-3 rounded-lg border hover:border-violet-500/40 transition-colors">
                        <div className="flex items-center justify-between mb-1">
                          <p className="font-semibold text-sm">CS-GY 6543</p>
                          <Badge variant="outline" className="text-xs border-violet-500/40 text-violet-700">Final</Badge>
                        </div>
                        <p className="text-xs text-muted-foreground mb-2">Human-Computer Interaction</p>
                        <div className="space-y-1 text-xs text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <Calendar className="h-3 w-3" />
                            <span>May 10, 2026</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="h-3 w-3" />
                            <span>Online - TBA</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-3 rounded-lg border hover:border-violet-500/40 transition-colors">
                        <div className="flex items-center justify-between mb-1">
                          <p className="font-semibold text-sm">CS-GY 6083</p>
                          <Badge variant="outline" className="text-xs border-violet-500/40 text-violet-700">Final</Badge>
                        </div>
                        <p className="text-xs text-muted-foreground mb-2">Software Engineering</p>
                        <div className="space-y-1 text-xs text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <Calendar className="h-3 w-3" />
                            <span>May 12, 2026</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="h-3 w-3" />
                            <span>10:00 AM - 12:00 PM</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="h-3 w-3" />
                            <span>Room 325, Jay St</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Resources */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Resources</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <Button variant="ghost" className="w-full justify-start text-sm" size="sm">
                        <Book className="h-4 w-4 mr-2" />
                        Course Feedback
                      </Button>
                      <Button variant="ghost" className="w-full justify-start text-sm" size="sm">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Weekly Schedule
                      </Button>
                      <Button variant="ghost" className="w-full justify-start text-sm" size="sm">
                        <BookmarkPlus className="h-4 w-4 mr-2" />
                        Bookstore
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'search-courses' && (
            <div className="h-full">
              {/* Search Header */}
              <div className="border-b bg-card p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold">Course Search</h2>
                    <p className="text-sm text-muted-foreground">Spring 2026 | Graduate | Tandon School of Engineering</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" onClick={() => setShowFilters(!showFilters)}>
                      <Filter className="mr-2 h-4 w-4" />
                      {showFilters ? 'Hide' : 'Show'} Filters
                    </Button>
                    <Button>
                      <Download className="mr-2 h-4 w-4" />
                      Export Results
                    </Button>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <div className="flex-1">
                    <Input 
                      placeholder="Search by course number, title, or instructor..."
                      className="h-12"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <Button size="lg" className="px-8">
                    <Search className="mr-2 h-4 w-4" />
                    Search
                  </Button>
                </div>

                {showFilters && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t">
                    <div className="space-y-2">
                      <Label className="text-xs font-medium">School</Label>
                      <Select defaultValue="tandon">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="tandon">Tandon Engineering</SelectItem>
                          <SelectItem value="arts">Arts & Science</SelectItem>
                          <SelectItem value="gallatin">Gallatin</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-medium">Instruction Mode</Label>
                      <Select defaultValue="all">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All</SelectItem>
                          <SelectItem value="in-person">In-Person</SelectItem>
                          <SelectItem value="online">Online</SelectItem>
                          <SelectItem value="hybrid">Hybrid</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-medium">Status</Label>
                      <Select defaultValue="all">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All</SelectItem>
                          <SelectItem value="open">Open Only</SelectItem>
                          <SelectItem value="waitlist">Wait List Available</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-medium">Credits</Label>
                      <Select defaultValue="all">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All</SelectItem>
                          <SelectItem value="1">1 Credit</SelectItem>
                          <SelectItem value="3">3 Credits</SelectItem>
                          <SelectItem value="variable">Variable</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                )}
              </div>

              {/* Results */}
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">
                    Showing <span className="font-semibold text-foreground">{availableCourses.length}</span> results for CS-GY courses
                  </p>
                  <div className="flex items-center gap-2">
                    <Label className="text-xs">Sort by:</Label>
                    <Select defaultValue="course">
                      <SelectTrigger className="w-[180px] h-9">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="course">Course Number</SelectItem>
                        <SelectItem value="availability">Availability</SelectItem>
                        <SelectItem value="time">Time</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-3">
                  {availableCourses.map((course) => (
                    <Card key={course.id} className="overflow-hidden hover:shadow-md transition-shadow">
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1 space-y-2">
                            <div className="flex items-center gap-2 flex-wrap">
                              <Badge variant="outline" className="font-mono font-semibold text-sm border-primary/50 text-primary">
                                {course.code}
                              </Badge>
                              <Badge variant="outline" className="text-xs">
                                Section {course.section}
                              </Badge>
                              <Badge variant="outline" className="text-xs">
                                Class #{course.classNumber}
                              </Badge>
                              {getStatusBadge(course)}
                              {getModeBadge(course.mode)}
                            </div>
                            <h3 className="text-lg font-semibold leading-tight">{course.name}</h3>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground flex-wrap">
                              <div className="flex items-center gap-1.5">
                                <User className="h-4 w-4" />
                                <span>{course.instructor}</span>
                              </div>
                              <div className="flex items-center gap-1.5">
                                <BookOpen className="h-4 w-4" />
                                <span className="font-medium text-foreground">{course.credits} {course.credits.includes('-') ? 'credits' : course.credits === '3' ? 'credits' : 'credit'}</span>
                              </div>
                              <div className="flex items-center gap-1.5">
                                <Book className="h-4 w-4" />
                                <span>{course.component}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex flex-col items-end gap-2">
                            <Button size="sm" className="bg-primary hover:bg-primary/90">
                              <Plus className="mr-2 h-4 w-4" />
                              Add to Cart
                            </Button>
                            <Button size="sm" variant="ghost">
                              <BookmarkPlus className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pb-3 border-b">
                          <div className="space-y-1">
                            <p className="text-xs font-medium text-muted-foreground">Schedule</p>
                            <div className="flex items-center gap-2">
                              <Clock className="h-4 w-4 text-muted-foreground" />
                              <span className="text-sm font-medium">{course.time}</span>
                            </div>
                            <p className="text-xs text-muted-foreground pl-6">{course.day}</p>
                          </div>
                          <div className="space-y-1">
                            <p className="text-xs font-medium text-muted-foreground">Location</p>
                            <div className="flex items-center gap-2">
                              <MapPin className="h-4 w-4 text-muted-foreground" />
                              <span className="text-sm">{course.location}</span>
                            </div>
                          </div>
                          <div className="space-y-1">
                            <p className="text-xs font-medium text-muted-foreground">Enrollment</p>
                            <div className="flex items-center gap-2">
                              <Users className="h-4 w-4 text-muted-foreground" />
                              <span className={`text-sm font-medium ${getCapacityColor(course.enrolled, course.capacity)}`}>
                                {course.enrolled} / {course.capacity}
                              </span>
                              <span className="text-xs text-muted-foreground">
                                ({course.capacity - course.enrolled} seats)
                              </span>
                            </div>
                            {course.waitlist > 0 && (
                              <p className="text-xs text-amber-600 pl-6 font-medium">{course.waitlist} on waitlist</p>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <span className="text-xs text-muted-foreground">{course.dates}</span>
                          {course.consent !== 'No Special Consent Required' && (
                            <>
                              <span className="text-muted-foreground">•</span>
                              <AlertCircle className="h-4 w-4 text-amber-500" />
                              <span className="text-xs text-amber-600 font-medium">{course.consent}</span>
                            </>
                          )}
                          <span className="text-muted-foreground">•</span>
                          <span className="text-xs text-muted-foreground">{course.grading}</span>
                        </div>

                        {expandedCourse === course.id ? (
                          <div className="space-y-3 pt-3 border-t">
                            <div>
                              <h4 className="text-sm font-semibold mb-2">Course Description</h4>
                              <p className="text-sm text-muted-foreground leading-relaxed">{course.description}</p>
                            </div>
                            {course.syllabus && (
                              <div>
                                <a 
                                  href={course.syllabus} 
                                  target="_blank" 
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-2 text-sm text-primary hover:underline font-medium"
                                >
                                  <ExternalLink className="h-4 w-4" />
                                  View Syllabus
                                </a>
                              </div>
                            )}
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              onClick={() => setExpandedCourse(null)}
                              className="w-full"
                            >
                              <ChevronUp className="mr-2 h-4 w-4" />
                              Show Less
                            </Button>
                          </div>
                        ) : (
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            onClick={() => setExpandedCourse(course.id)}
                            className="w-full"
                          >
                            <ChevronDown className="mr-2 h-4 w-4" />
                            Show More Details
                          </Button>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'my-courses' && (
            <div className="p-6 space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>My Courses</CardTitle>
                      <CardDescription>Spring 2026 Course Schedule</CardDescription>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline">
                        <Download className="mr-2 h-4 w-4" />
                        Download Schedule
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="enrolled" className="w-full">
                    <TabsList>
                      <TabsTrigger value="enrolled">
                        Enrolled Courses
                        <Badge variant="secondary" className="ml-2">{enrolledCourses.length}</Badge>
                      </TabsTrigger>
                      <TabsTrigger value="cart">
                        Shopping Cart
                        <Badge variant="secondary" className="ml-2">0</Badge>
                      </TabsTrigger>
                    </TabsList>
                    <TabsContent value="enrolled" className="space-y-3 mt-6">
                      {enrolledCourses.map((course) => (
                        <Card key={course.id}>
                          <CardHeader>
                            <div className="flex items-start justify-between">
                              <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                  <Badge variant="outline" className="font-mono border-primary/50 text-primary">
                                    {course.code}
                                  </Badge>
                                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                                  <Badge variant="secondary" className="bg-green-500/10 text-green-700">
                                    Enrolled
                                  </Badge>
                                  {getModeBadge(course.mode)}
                                </div>
                                <h3 className="font-semibold">{course.name}</h3>
                                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                  <div className="flex items-center gap-1.5">
                                    <User className="h-4 w-4" />
                                    {course.instructor}
                                  </div>
                                  <div className="flex items-center gap-1.5">
                                    <BookOpen className="h-4 w-4" />
                                    {course.credits}
                                  </div>
                                </div>
                              </div>
                              <div className="flex gap-2">
                                <Button variant="outline" size="sm">Edit</Button>
                                <Button variant="outline" size="sm">Swap</Button>
                                <Button variant="outline" size="sm" className="text-destructive hover:bg-destructive/10">
                                  Drop
                                </Button>
                              </div>
                            </div>
                          </CardHeader>
                          <CardContent>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                              <div className="space-y-1">
                                <p className="text-xs font-medium text-muted-foreground">Schedule</p>
                                <div className="flex items-center gap-2">
                                  <Clock className="h-4 w-4 text-muted-foreground" />
                                  <span className="text-sm">{course.time}</span>
                                </div>
                                <p className="text-xs text-muted-foreground pl-6">{course.day}</p>
                              </div>
                              <div className="space-y-1">
                                <p className="text-xs font-medium text-muted-foreground">Location</p>
                                <div className="flex items-center gap-2">
                                  <MapPin className="h-4 w-4 text-muted-foreground" />
                                  <span className="text-sm">{course.location}</span>
                                </div>
                              </div>
                              <div className="space-y-1">
                                <p className="text-xs font-medium text-muted-foreground">Session Dates</p>
                                <div className="flex items-center gap-2">
                                  <Calendar className="h-4 w-4 text-muted-foreground" />
                                  <span className="text-xs text-muted-foreground">{course.dates}</span>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </TabsContent>
                    <TabsContent value="cart">
                      <Card className="bg-muted/30">
                        <CardContent className="flex flex-col items-center justify-center py-12">
                          <div className="rounded-full bg-muted p-3 mb-4">
                            <BookOpen className="h-6 w-6 text-muted-foreground" />
                          </div>
                          <p className="text-sm text-muted-foreground mb-4">Your shopping cart is empty</p>
                          <Button variant="outline" onClick={() => setActiveTab('search-courses')}>
                            <Plus className="mr-2 h-4 w-4" />
                            Search for Courses
                          </Button>
                        </CardContent>
                      </Card>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
