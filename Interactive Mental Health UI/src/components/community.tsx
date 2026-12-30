import { motion } from 'motion/react'
import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Badge } from './ui/badge'
import { Avatar, AvatarFallback } from './ui/avatar'
import { useReveal } from '@/hooks/use-reveal'
import {
  Users,
  MessageCircle,
  Heart,
  Share,
  Plus,
  Search,
  Filter,
  Clock,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Lock,
  Globe
} from 'lucide-react'

export function Community() {
  const [newPostContent, setNewPostContent] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', label: 'All Posts', count: 245 },
    { id: 'anxiety', label: 'Anxiety Support', count: 89 },
    { id: 'depression', label: 'Depression', count: 67 },
    { id: 'stress', label: 'Study Stress', count: 45 },
    { id: 'relationships', label: 'Relationships', count: 34 },
    { id: 'motivation', label: 'Motivation', count: 28 }
  ]

  const posts = [
    {
      id: 1,
      author: 'Sarah M.',
      avatar: 'SM',
      title: 'Dealing with exam anxiety - what works for you?',
      content: 'I\'ve been struggling with severe anxiety during exams. My heart races, I can\'t focus, and sometimes I go blank even though I know the material. Has anyone found techniques that really help?',
      category: 'anxiety',
      timestamp: '2 hours ago',
      likes: 23,
      comments: 8,
      isAnonymous: false,
      isPinned: false,
      tags: ['exams', 'anxiety', 'coping']
    },
    {
      id: 2,
      author: 'Anonymous',
      avatar: 'A',
      title: 'Feeling overwhelmed with everything',
      content: 'University, part-time job, family expectations... I feel like I\'m drowning. Some days I don\'t even want to get out of bed. How do you manage when everything feels like too much?',
      category: 'depression',
      timestamp: '5 hours ago',
      likes: 45,
      comments: 12,
      isAnonymous: true,
      isPinned: true,
      tags: ['overwhelmed', 'support', 'depression']
    },
    {
      id: 3,
      author: 'Alex J.',
      avatar: 'AJ',
      title: 'Study group success story!',
      content: 'Just wanted to share that joining a study group through this platform has been amazing! Not only are my grades improving, but I\'ve made real friends who understand the struggles. Don\'t be afraid to reach out!',
      category: 'motivation',
      timestamp: '1 day ago',
      likes: 67,
      comments: 15,
      isAnonymous: false,
      isPinned: false,
      tags: ['success', 'study-groups', 'friendship']
    },
    {
      id: 4,
      author: 'Anonymous',
      avatar: 'A',
      title: 'Relationship stress affecting my mental health',
      content: 'My relationship with my partner has been rocky lately and it\'s affecting my ability to focus on studies and self-care. How do you balance relationship issues with taking care of your mental health?',
      category: 'relationships',
      timestamp: '2 days ago',
      likes: 34,
      comments: 19,
      isAnonymous: true,
      isPinned: false,
      tags: ['relationships', 'balance', 'self-care']
    }
  ]

  const supportGroups = [
    {
      id: 1,
      name: 'Anxiety Support Circle',
      description: 'A safe space to share experiences and coping strategies for anxiety',
      members: 234,
      isPrivate: false,
      recentActivity: 'Active now',
      color: 'from-[var(--color-clay)] to-[var(--color-sage)]'
    },
    {
      id: 2,
      name: 'Study Stress Solutions',
      description: 'Tips and support for managing academic pressure',
      members: 189,
      isPrivate: false,
      recentActivity: '2 hours ago',
      color: 'from-[var(--color-clay)] to-[var(--color-sage-soft)]'
    },
    {
      id: 3,
      name: 'Mindfulness & Meditation',
      description: 'Daily mindfulness practices and guided sessions',
      members: 156,
      isPrivate: false,
      recentActivity: '4 hours ago',
      color: 'from-[var(--color-ink-soft)] to-[var(--color-clay)]'
    },
    {
      id: 4,
      name: 'Crisis Support Network',
      description: 'Immediate peer support for mental health emergencies',
      members: 98,
      isPrivate: true,
      recentActivity: 'Always active',
      color: 'from-[var(--color-destructive)] to-[var(--color-destructive-soft)]'
    }
  ]

  const filteredPosts = posts.filter(post => 
    (selectedCategory === 'all' || post.category === selectedCategory) &&
    (post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
     post.content.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  const createPost = () => {
    if (newPostContent.trim()) {
      // Here you would send to backend
      console.log('Creating post:', newPostContent)
      setNewPostContent('')
    }
  }

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold bg-gradient-to-r from-[var(--color-ink)] to-[var(--color-clay)] bg-clip-text text-transparent mb-2">
            Community Support
          </h1>
          <p className="text-[var(--color-text-muted)]">
            Connect with fellow students, share experiences, and find support in our caring community.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Create Post */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card className="bg-[var(--color-paper)] border border-[var(--color-border)] dark:border-border">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Plus className="w-5 h-5" /> Share with the Community
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Input
                    placeholder="What's on your mind? Share your thoughts, ask for advice, or offer support..."
                    value={newPostContent}
                    onChange={(e) => setNewPostContent(e.target.value)}
                    className="min-h-[100px] bg-[var(--color-paper)] border border-[var(--color-border)] rounded-md"
                  />
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-[var(--color-text-muted)]">
                      <Globe className="w-4 h-4" /> Public post
                      <Button variant="ghost" size="sm" className="p-0 h-auto text-xs">
                        Change
                      </Button>
                    </div>
                    <Button 
                      onClick={createPost}
                      disabled={!newPostContent.trim()}
                      className="bg-gradient-to-r from-[var(--color-clay)] to-[var(--color-sage)] hover:from-[var(--color-ink-soft)] hover:to-[var(--color-text-muted)] dark:from-[var(--color-600)] dark:to-[var(--color-500)] dark:hover:from-[var(--color-700)] dark:hover:to-[var(--color-600)]"
                    >
                      <Plus className="w-4 h-4 mr-2" /> Post
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Search and Filter */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[var(--color-text-muted)] w-4 h-4" />
                <Input
                  placeholder="Search posts..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-[var(--color-paper)] border border-[var(--color-border)] rounded-md"
                />
              </div>
              <div className="flex gap-2 overflow-x-auto pb-2">
                {categories.map((category) => (
                  <Button
                    key={category.id}
                    variant={selectedCategory === category.id ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(category.id)}
                    className={`whitespace-nowrap px-4 py-2 rounded-md text-sm ${
                      selectedCategory === category.id
                        ? 'bg-gradient-to-r from-[var(--color-clay)] to-[var(--color-sage)] dark:from-[var(--color-700)] dark:to-[var(--color-600)]'
                        : 'bg-[var(--color-paper)] hover:bg-[var(--color-white)] dark:bg-[var(--color-secondary/60)] dark:hover:bg-[var(--color-secondary)]'
                    }`}
                  >
                    {category.label}
                    <Badge variant="secondary" className="ml-2 text-xs">
                      {category.count}
                    </Badge>
                  </Button>
                ))}
              </div>
            </motion.div>

            {/* Posts */}
            <div className="space-y-4">
              {filteredPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  <Card className={`bg-[var(--color-paper)] border border-[var(--color-border)] dark:border-border dark:bg-[var(--color-card)] shadow-lg hover:shadow-xl transition-all duration-300 ${post.isPinned ? 'ring-2 ring-yellow-200 dark:ring-yellow-600/50' : ''}`}>
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <Avatar className={`w-10 h-10 ${post.isAnonymous 
                          ? 'bg-gradient-to-br from-gray-400 to-gray-500' 
                          : 'bg-gradient-to-br from-[var(--color-clay)] to-[var(--color-sage)]'}`}>
                          <AvatarFallback className="text-white">
                            {post.avatar}
                          </AvatarFallback>
                        </Avatar>
                          </AvatarFallback>
                        </Avatar>
                        
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="font-medium text-[var(--color-ink)]">{post.author}</span>
                            {post.isAnonymous && (
                              <Badge variant="outline" className="text-xs">
                                <Lock className="w-3 h-3 mr-1" /> Anonymous
                              </Badge>
                            )}
                            {post.isPinned && (
                              <Badge variant="outline" className="text-xs bg-yellow-500/20 text-yellow-800 dark:text-yellow-400 border-yellow-200 dark:border-yellow-600/50">
                                Pinned
                              </Badge>
                            )}
                            <span className="text-sm text-[var(--color-text-muted)]">{post.timestamp}</span>
                          </div>
                          
                          <h3 className="font-semibold mb-2 line-clamp-2">{post.title}</h3>
                          <p className="text-[var(--color-text-muted)] mb-4 line-clamp-3">{post.content}</p>
                          
                          <div className="flex flex-wrap gap-2 mb-4">
                            {post.tags.map((tag, idx) => (
                              <Badge key={idx} variant="outline" className="text-xs">
                                #{tag}
                              </Badge>
                            ))}
                          </div>
                          
                          <div className="flex items-center gap-6">
                            <Button variant="ghost" size="sm" className="text-[var(--color-text-muted)] hover:text-[var(--color-ink)]">
                              <Heart className="w-4 h-4 mr-1" /> {post.likes}
                            </Button>
                            <Button variant="ghost" size="sm" className="text-[var(--color-text-muted)] hover:text-[var(--color-ink)]">
                              <MessageCircle className="w-4 h-4 mr-1" /> {post.comments}
                            </Button>
                            <Button variant="ghost" size="sm" className="text-[var(--color-text-muted)] hover:text-[var(--color-ink)]">
                              <Share className="w-4 h-4 mr-1" /> Share
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Community Stats */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Card className="bg-[var(--color-paper)] border border-[var(--color-border)] dark:border-border dark:bg-[var(--color-card)]">
                  <CardContent className="p-6">
                    <div className="text-center space-y-4">
                      <div className="flex items-center gap-3">
                        <Users className="w-10 h-10 bg-gradient-to-br from-[var(--color-clay)] to-[var(--color-sage)] rounded-full flex items-center justify-center mx-auto">
                          <Users className="w-5 h-5 text-[var(--color-paper)]" />
                        </Users>
                        <div>
                          <p className="text-2xl font-bold text-[var(--color-ink)]">2,847</p>
                          <p className="text-sm text-[var(--color-text-muted)]">Active Members</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <p className="text-lg font-semibold text-[var(--color-ink)]">156</p>
                          <p className="text-xs text-[var(--color-text-muted)]">Online Now</p>
                        </div>
                        <div>
                          <p className="text-lg font-semibold text-[var(--color-ink)]">89</p>
                          <p className="text-xs text-[var(--color-text-muted)]">New Today</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Support Groups */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                <Card className="bg-[var(--color-paper)] border border-[var(--color-border)] dark:border-border dark:bg-[var(--color-card)]">
                  <CardHeader>
                    <CardTitle className="text-lg text-[var(--color-ink)]">Support Groups</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {supportGroups.map((group, index) => (
                      <div
                        key={group.id}
                        className="p-4 rounded-lg bg-[var(--color-clay-soft)] border border-[var(--color-border)] dark:bg-[var(--color-card-soft)] dark:border-border transition-colors cursor-pointer"
                      >
                        <div className="flex items-start gap-3">
                          <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${group.color} flex items-center justify-center`}>
                            {group.isPrivate ? <Lock className="w-4 h-4 text-[var(--color-paper)]" /> : <Users className="w-4 h-4 text-[var(--color-paper)]" />}
                          </div>
                          <div className="flex-1">
                            <h4 className="font-medium text-sm mb-1">{group.name}</h4>
                            <p className="text-xs text-[var(--color-text-muted)] mb-2">{group.description}</p>
                            <div className="flex items-center justify-between">
                              <span className="text-xs text-[var(--color-text-muted)]">{group.members} members</span>
                              <span className="text-xs text-green-600 dark:text-green-400">{group.recentActivity}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                    <Button className="w-full bg-gradient-to-r from-[var(--color-clay)] to-[var(--color-sage)] hover:from-[var(--color-ink-soft)] hover:to-[var(--color-text-muted)] dark:from-[var(--color-700)] dark:to-[var(--color-600)] dark:hover:from-[var(--color-700)] dark:hover:to-[var(--color-600)]">
                      Browse All Groups
                    </Button>
                  </Card>
                </motion.div>

                {/* Community Guidelines */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                >
                  <Card className="bg-[var(--color-clay)] border border-[var(--color-border)] shadow-lg">
                    <CardContent className="p-4">
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-[var(--color-ink)]" />
                          <span className="text-sm font-medium text-[var(--color-ink)] dark:text-[var(--color-200)]">Community Guidelines</span>
                        </div>
                        <ul className="text-xs text-[var(--color-text-muted)] dark:text-[var(--color-300)] space-y-1">
                          <li>• Be respectful and supportive</li>
                          <li>• No medical advice - seek professionals</li>
                          <li>• Respect privacy and anonymity</li>
                          <li>• Report concerning content</li>
                        </ul>
                      </div>
                    </Card>
                </motion.div>

                {/* Crisis Resources */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6, duration: 0.6 }}
                >
                  <Card className="bg-[var(--color-destructive-soft)] border border-[var(--color-destructive)] shadow-lg">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 text-[var(--color-destructive)]" />
                        <span className="text-sm font-medium text-[var(--color-destructive)]">Need Immediate Help?</span>
                      </div>
                      <p className="text-xs text-[var(--color-text-muted)]">
                        If you're in crisis, please contact emergency services or a mental health professional immediately.
                      </p>
                      <Button size="sm" variant="outline" className="w-full border-[var(--color-destructive)] text-[var(--color-destructive)] hover:bg-[var(--color-destructive-soft)] dark:border-[var(--color-destructive-800)] dark:hover:bg-[var(--color-destructive-900)/20">
                        Crisis Resources
                      </Button>
                    </div>
                  </Card>
                </motion.div>
              </div>
            </motion.div>

            {/* Overview Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-6"
            >
              <Alert className="border-[var(--color-destructive-soft)] bg-[var(--color-destructive-soft)] dark:border-[var(--color-destructive-800)] dark:bg-[var(--color-destructive-950)]">
                <AlertTriangle className="h-4 w-4 text-[var(--color-destructive)]" />
                <AlertDescription className="text-[var(--color-destructive)]">
                  <strong>{2} students</strong> require immediate attention. Review high-risk cases in the detailed reports below.
                </AlertDescription>
              </Alert>
            </motion.div>

            {/* Overview Stats Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6"
            >
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-[var(--color-text-muted)]">Total Students</p>
                      <p className="text-2xl font-bold text-[var(--color-ink)]">143</p>
                      <p className="text-xs text-green-600">+12% this month</p>
                    </div>
                    <Users className="w-8 h-8 text-[var(--color-ink)]" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-[var(--color-text-muted)]">Active Cases</p>
                      <p className="text-2xl font-bold text-[var(--color-ink)]">95</p>
                      <Progress value={(95/143)*100} className="mt-2" />
                    </div>
                    <FileText className="w-8 h-8 text-[var(--color-ink)]" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-[var(--color-text-muted)]">Critical Cases</p>
                      <p className="text-2xl font-bold text-red-600">7</p>
                      <p className="text-xs text-muted-foreground">Require immediate attention</p>
                    </div>
                    <AlertTriangle className="w-8 h-8 text-red-500" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-[var(--color-text-muted)]">Avg Mood Score</p>
                      <p className="text-2xl font-bold text-[var(--color-ink)]">6.4</p>
                      <div className="flex items-center gap-1 mt-1">
                        <TrendingUp className="w-3 h-3 text-green-500" />
                        <p className="text-xs text-green-600">Improving</p>
                      </div>
                    </div>
                    <TrendingUp className="w-8 h-8 text-purple-500" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Tabs */}
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-4 lg:w-[500px]">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="records">Student Records</TabsTrigger>
                <TabsTrigger value="analytics">Analytics</TabsTrigger>
                <TabsTrigger value="departments">Departments</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6 mt-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Monthly Trends</CardTitle>
                      <CardDescription>New cases, resolved cases, and active students</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={monthlyTrends}>
                            <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                            <XAxis dataKey="month" />
                            <YAxis />
                            <Tooltip />
                            <Area type="monotone" dataKey="active" stackId="1" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
                            <Area type="monotone" dataKey="newCases" stackId="2" stroke="#82ca9d" fill="#82ca9d" fillOpacity={0.6} />
                            <Area type="monotone" dataKey="resolved" stackId="3" stroke="#ffc658" fill="#ffc658" fillOpacity={0.6} />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Risk Level Distribution</CardTitle>
                      <CardDescription>Current risk assessment of all students</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={riskDistribution}
                              cx="50%"
                              cy="50%"
                              outerRadius={100}
                              fill="#8884d8"
                              dataKey="value"
                              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                            >
                              {riskDistribution.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                              ))
                            </Pie>
                            <Tooltip />
                        </PieChart>
                      </div>
                    </div>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="records" className="space-y-6 mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Student Medical Records</CardTitle>
                    <CardDescription>Comprehensive view of all student mental health records</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {/* Filters */}
                    <div className="flex flex-col md:flex-row gap-4 mb-6">
                      <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[var(--color-text-muted)]" />
                        <Input
                          placeholder="Search by name, ID, or department..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-10 bg-[var(--color-paper)] border border-[var(--color-border)] rounded-md"
                        />
                      </div>
                      <Select value={filterStatus} onValueChange={setFilterStatus}>
                        <SelectTrigger className="w-[150px]">
                          <Filter className="w-4 h-4 mr-2" />
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Status</SelectItem>
                          <SelectItem value="active">Active</SelectItem>
                          <SelectItem value="monitoring">Monitoring</SelectItem>
                          <SelectItem value="critical">Critical</SelectItem>
                        </SelectContent>
                      </Select>
                      <Select value={filterDepartment} onValueChange={setFilterDepartment}>
                        <SelectTrigger className="w-[180px]">
                          <SelectValue placeholder="Department" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Departments</SelectItem>
                          <SelectItem value="Computer Science">Computer Science</SelectItem>
                          <SelectItem value="Psychology">Psychology</SelectItem>
                          <SelectItem value="Engineering">Engineering</SelectItem>
                          <SelectItem value="Biology">Biology</SelectItem>
                          <SelectItem value="Business">Business</SelectItem>
                          <SelectItem value="Art">Art</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Records Table */}
                    <div className="rounded-lg border overflow-hidden">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Student</TableHead>
                            <TableHead>Department</TableHead>
                            <TableHead>Risk Level</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Recent Mood</TableHead>
                            <TableHead>Sessions</TableHead>
                            <TableHead>Provider</TableHead>
                            <TableHead>Next Appointment</TableHead>
                            <TableHead>Actions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {filteredRecords.map((record) => (
                            <TableRow key={record.id}>
                              <TableCell>
                                <div>
                                  <p className="font-medium text-[var(--color-ink)]">{record.name}</p>
                                  <p className="text-xs text-[var(--color-text-muted)]">{record.id} • {record.year}</p>
                                </div>
                              </TableCell>
                              <TableCell>{record.department}</TableCell>
                              <TableCell>
                                <Badge className="bg-[var(--risk-badge)]">{record.riskLevel}</Badge>
                              </TableCell>
                              <TableCell>
                                <Badge className="bg-[var(--status-badge)]">{record.status}</Badge>
                              </TableCell>
                              <TableCell>
                                <div className="flex items-center gap-2">
                                  <span>{record.recentMood}/10</span>
                                  <div className="w-12 h-2 bg-[var(--color-muted)] rounded-full">
                                    <div 
                                      className="h-full bg-[var(--color-ink)] rounded-full" 
                                      style={{ width: `${(record.recentMood / 10) * 100}%` }}
                                    />
                                  </div>
                                </div>
                              </TableCell>
                              <TableCell>{record.totalSessions}</TableCell>
                              <TableCell>{record.provider}</TableCell>
                              <TableCell>
                                <div className="flex items-center gap-1">
                                  <Calendar className="w-4 h-4 text-[var(--color-text-muted)]" />
                                  <span className="text-sm">{new Date(record.nextAppointment).toLocaleDateString()}</span>
                                </div>
                              </TableCell>
                              <TableCell>
                                <div className="flex items-center gap-2">
                                  <Button variant="ghost" size="sm">
                                    <Eye className="w-4 h-4" />
                                  </Button>
                                  <Button variant="ghost" size="sm">
                                    <Phone className="w-4 h-4" />
                                  </Button>
                                </div>
                              </TableCell>
                            </TableRow>
                          ))
                        </TableBody>
                      </Table>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="analytics" className="space-y-6 mt-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Session Volume Trends</CardTitle>
                      <CardDescription>Monthly therapy session statistics</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={monthlyTrends}>
                            <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                            <XAxis dataKey="month" />
                            <YAxis />
                            <Tooltip />
                            <Line type="monotone" dataKey="newCases" stroke="#8884d8" strokeWidth={2} name="New Cases" />
                            <Line type="monotone" dataKey="resolved" stroke="#82ca9d" strokeWidth={2} name="Resolved" />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Department Comparison</CardTitle>
                      <CardDescription>Average mood scores by department</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={departmentStats.slice(0, 5)}>
                            <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                            <XAxis 
                              dataKey="department" 
                              angle={-45} 
                              textAnchor="end"
                              height={80}
                              fontSize={12}
                            />
                            <YAxis domain={[0, 10]} />
                            <Tooltip />
                            <Bar dataKey="avgMood" fill="#8884d8" />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="departments" className="space-y-6 mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Department Statistics</CardTitle>
                    <CardDescription>Mental health metrics by academic department</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {departmentStats.map((dept, index) => (
                      <motion.div
                        key={dept.department}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center justify-between p-4 border rounded-lg hover:bg-[var(--color-clay-soft)] dark:hover:bg-[var(--color-card-soft)] transition-colors"
                      >
                        <div className="flex-1">
                          <h4 className="font-medium text-[var(--color-ink)]">{dept.department}</h4>
                          <p className="text-sm text-[var(--color-text-muted)]">{dept.students} students enrolled</p>
                        </div>
                        <div className="flex items-center gap-6">
                          <div className="text-center">
                            <p className="text-sm text-[var(--color-text-muted)]">Avg Mood</p>
                            <p className="font-bold">{dept.avgMood}/10</p>
                          </div>
                          <div className="text-center">
                            <p className="text-sm text-[var(--color-text-muted)]">Total Sessions</p>
                            <p className="font-bold">{dept.sessions}</p>
                          </div>
                          <div className="w-24">
                            <Progress value={(dept.avgMood / 10) * 100} />
                          </div>
                        </div>
                      </motion.div>
                    ))
                  </div>
                </CardContent>
              </Card>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}