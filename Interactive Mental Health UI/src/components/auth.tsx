import { motion } from 'motion/react'
import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { Badge } from './ui/badge'
import { Heart, Shield, GraduationCap, Building2 } from 'lucide-react'

interface AuthProps {
  onLogin: (role: 'student' | 'admin', userData: any) => void
}

export function Auth({ onLogin }: AuthProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [studentId, setStudentId] = useState('')

  const handleStudentLogin = () => {
    // Mock student login
    onLogin('student', {
      id: '1',
      name: 'John Smith',
      email: email || 'john.smith@university.edu',
      studentId: studentId || 'STU123456',
      program: 'Computer Science',
      year: 'Junior'
    })
  }

  const handleAdminLogin = () => {
    // Mock admin login
    onLogin('admin', {
      id: '1',
      name: 'Dr. Sarah Johnson',
      email: email || 'sarah.johnson@university.edu',
      role: 'Mental Health Coordinator',
      department: 'Student Services'
    })
  }

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <div className="w-16 h-8 rounded bg-[var(--color-clay)] flex items-center justify-center mx-auto mb-4">
            <Heart className="w-8 h-8 text-[var(--color-ink)]" />
          </div>
          <h1 className="font-serif font-bold text-2xl text-[var(--color-ink)] mb-2">
            MindSupport
          </h1>
          <p className="text-[var(--color-text-muted)] mb-4">
            Digital Mental Health Support System
          </p>
        </div>

        <Card className="bg-[var(--color-paper)] border border-[var(--color-border)]">
          <CardContent className="p-6">
            <Tabs defaultValue="student" className="space-y-6">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="student" className="flex items-center gap-2">
                  <GraduationCap className="w-4 h-4" /> Student
                </TabsTrigger>
                <TabsTrigger value="admin" className="flex items-center gap-2">
                  <Building2 className="w-4 h-4" /> Admin
                </TabsTrigger>
              </TabsList>

              <TabsContent value="student" className="space-y-4">
                <div className="text-center mb-4">
                  <Badge variant="outline" className="bg-[var(--color-clay)] text-[var(--color-ink)] border border-[var(--color-ink)]">
                    <GraduationCap className="w-3 h-3 mr-1" /> Student Access
                  </Badge>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="student-email">University Email</Label>
                    <Input
                      id="student-email"
                      type="email"
                      placeholder="john.smith@university.edu"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="bg-[var(--color-paper)] border border-[var(--color-border)] rounded-md"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="student-id">Student ID</Label>
                    <Input
                      id="student-id"
                      placeholder="STU123456"
                      value={studentId}
                      onChange={(e) => setStudentId(e.target.value)}
                      className="bg-[var(--color-paper)] border border-[var(--color-border)] rounded-md"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="student-password">Password</Label>
                    <Input
                      id="student-password"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="bg-[var(--color-paper)] border border-[var(--color-border)] rounded-md"
                    />
                  </div>
                </div>

                <Button
                  onClick={handleStudentLogin}
                  className="w-full bg-[var(--color-ink)] text-[var(--color-paper)] rounded-lg py-3 text-sm font-medium hover:scale-95 transition-transform mt-4"
                >
                  Sign In as Student
                </Button>

                <p className="text-xs text-[var(--color-text-muted)] text-center mt-3">
                  Access mood tracking, resources, and peer community
                </p>
              </TabsContent>

              <TabsContent value="admin" className="space-y-4">
                <div className="text-center mb-4">
                  <Badge variant="outline" className="bg-[var(--color-clay)] text-[var(--color-ink)] border border-[var(--color-ink)]">
                    <Shield className="w-3 h-3 mr-1" /> Administrative Access
                  </Badge>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="admin-email">Staff Email</Label>
                    <Input
                      id="admin-email"
                      type="email"
                      placeholder="sarah.johnson@university.edu"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="bg-[var(--color-paper)] border border-[var(--color-border)] rounded-md"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="admin-password">Password</Label>
                    <Input
                      id="admin-password"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="bg-[var(--color-paper)] border border-[var(--color-border)] rounded-md"
                    />
                  </div>
                </div>

                <Button
                  onClick={handleAdminLogin}
                  className="w-full bg-[var(--color-ink)] text-[var(--color-paper)] rounded-lg py-3 text-sm font-medium hover:scale-95 transition-transform mt-4"
                >
                  Sign In as Admin
                </Button>

                <p className="text-xs text-[var(--color-text-muted)] text-center mt-3">
                  Access analytics, student management, and system oversight
                </p>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}