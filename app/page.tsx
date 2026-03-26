"use client"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  BookOpen,
  Download,
  Upload,
  Users,
  Trophy,
  MessageCircle,
  Briefcase,
  Bot,
  Search,
  Star,
  Play,
  Clock,
  Target,
  Award,
  Moon,
  Sun,
  Plus,
  ThumbsUp,
  Send,
  FileText,
  LogOut,
  Home,
  GraduationCap,
  Brain,
  Rocket,
  Flame,
} from "lucide-react"

interface User {
  id: number
  name: string
  email: string
  branch: string
  semester: number
  badges: string[]
  points: number
  level: string
  streak: number
  coursesCompleted: number
  rank: number
}

interface Note {
  id: number
  title: string
  subject: string
  branch: string
  semester: number
  fileUrl: string
  uploaderId: number
  uploaderName: string
  rating: number
  downloads: number
  uploadDate: string
  description: string
  tags: string[]
}

interface Course {
  id: number
  title: string
  description: string
  instructor: string
  progress: number
  totalLessons: number
  completedLessons: number
  category: string
  difficulty: string
  branch: string
  duration: string
}

interface Quiz {
  id: number
  title: string
  subject: string
  difficulty: string
  questions: QuizQuestion[]
  timeLimit: number
  branch: string
}

interface QuizQuestion {
  id: number
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
}

interface ForumPost {
  id: number
  title: string
  content: string
  author: string
  authorId: number
  replies: number
  votes: number
  timestamp: string
  tags: string[]
}

interface CareerResource {
  id: number
  title: string
  description: string
  category: string
  icon: string
  content: string[]
}

export default function StudentPlatform() {
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [loginForm, setLoginForm] = useState({ email: "", password: "" })

  const [notes, setNotes] = useState<Note[]>([])
  const [courses, setCourses] = useState<Course[]>([])
  const [quizzes, setQuizzes] = useState<Quiz[]>([])
  const [forumPosts, setForumPosts] = useState<ForumPost[]>([])
  const [careerResources, setCareerResources] = useState<CareerResource[]>([])
  const [currentQuiz, setCurrentQuiz] = useState<Quiz | null>(null)
  const [quizAnswers, setQuizAnswers] = useState<number[]>([])
  const [quizResults, setQuizResults] = useState<any>(null)
  const [aiMessages, setAiMessages] = useState<{ role: string; content: string }[]>([])
  const [aiInput, setAiInput] = useState("")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedBranch, setSelectedBranch] = useState("")
  const [selectedSemester, setSelectedSemester] = useState("")
  const [newDiscussion, setNewDiscussion] = useState({ title: "", content: "", tags: "" })
  const [showNewDiscussion, setShowNewDiscussion] = useState(false)
  const [isAiLoading, setIsAiLoading] = useState(false)
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null)
  const [showUploadForm, setShowUploadForm] = useState(false)
  const [uploadForm, setUploadForm] = useState({
    title: "",
    subject: "",
    branch: "",
    semester: "",
    description: "",
    tags: "",
    file: null as File | null,
  })
  const [selectedCareerResource, setSelectedCareerResource] = useState<CareerResource | null>(null)

  const branches = [
    { code: "CSE", name: "Computer Science & Engineering", icon: "💻" },
    { code: "ECE", name: "Electronics & Communication", icon: "📡" },
    { code: "EEE", name: "Electrical & Electronics", icon: "⚡" },
    { code: "MECH", name: "Mechanical Engineering", icon: "⚙️" },
    { code: "CIVIL", name: "Civil Engineering", icon: "🏗️" },
    { code: "AIML", name: "AI & Machine Learning", icon: "🤖" },
    { code: "DS", name: "Data Science", icon: "📊" },
    { code: "CYBER", name: "Cyber Security", icon: "🔒" },
    { code: "AERO", name: "Aeronautical Engineering", icon: "✈️" },
    { code: "CHEM", name: "Chemical Engineering", icon: "🧪" },
  ]

  useEffect(() => {
    initializeData()
  }, [])

  const [activeTab, setActiveTab] = useState("dashboard")

  const initializeData = () => {
    setNotes([
      // CSE Notes
      {
        id: 1,
        title: "Complete C Programming Guide",
        subject: "C Programming",
        branch: "CSE",
        semester: 2,
        fileUrl: "/notes/c-programming-complete.pdf",
        uploaderId: 2,
        uploaderName: "Alice Johnson",
        rating: 4.9,
        downloads: 1245,
        uploadDate: "2024-01-15",
        description: "Comprehensive guide covering pointers, memory management, and advanced C concepts",
        tags: ["programming", "c", "pointers", "memory"],
      },
      {
        id: 2,
        title: "Data Structures & Algorithms in C++",
        subject: "DSA",
        branch: "CSE",
        semester: 3,
        fileUrl: "/notes/dsa-cpp.pdf",
        uploaderId: 3,
        uploaderName: "Bob Smith",
        rating: 4.8,
        downloads: 987,
        uploadDate: "2024-01-20",
        description: "Complete DSA implementation with time complexity analysis",
        tags: ["dsa", "cpp", "algorithms", "complexity"],
      },
      // AIML Notes
      {
        id: 3,
        title: "Machine Learning Fundamentals",
        subject: "Machine Learning",
        branch: "AIML",
        semester: 4,
        fileUrl: "/notes/ml-fundamentals.pdf",
        uploaderId: 4,
        uploaderName: "Carol Davis",
        rating: 4.7,
        downloads: 756,
        uploadDate: "2024-01-18",
        description: "Introduction to ML algorithms, supervised and unsupervised learning",
        tags: ["ml", "ai", "algorithms", "python"],
      },
      {
        id: 4,
        title: "Deep Learning with Neural Networks",
        subject: "Deep Learning",
        branch: "AIML",
        semester: 5,
        fileUrl: "/notes/deep-learning.pdf",
        uploaderId: 5,
        uploaderName: "David Wilson",
        rating: 4.8,
        downloads: 654,
        uploadDate: "2024-01-22",
        description: "CNN, RNN, LSTM architectures with TensorFlow implementation",
        tags: ["deep-learning", "neural-networks", "tensorflow", "cnn"],
      },
      // ECE Notes
      {
        id: 5,
        title: "Digital Signal Processing",
        subject: "DSP",
        branch: "ECE",
        semester: 4,
        fileUrl: "/notes/dsp-fundamentals.pdf",
        uploaderId: 6,
        uploaderName: "Emma Brown",
        rating: 4.6,
        downloads: 543,
        uploadDate: "2024-01-25",
        description: "Fourier transforms, Z-transforms, and digital filter design",
        tags: ["dsp", "signals", "fourier", "filters"],
      },
      {
        id: 6,
        title: "VLSI Design Principles",
        subject: "VLSI",
        branch: "ECE",
        semester: 6,
        fileUrl: "/notes/vlsi-design.pdf",
        uploaderId: 7,
        uploaderName: "Frank Miller",
        rating: 4.5,
        downloads: 432,
        uploadDate: "2024-01-28",
        description: "CMOS technology, layout design, and fabrication processes",
        tags: ["vlsi", "cmos", "layout", "fabrication"],
      },
      // CYBER Notes
      {
        id: 7,
        title: "Network Security Fundamentals",
        subject: "Network Security",
        branch: "CYBER",
        semester: 3,
        fileUrl: "/notes/network-security.pdf",
        uploaderId: 8,
        uploaderName: "Grace Lee",
        rating: 4.7,
        downloads: 678,
        uploadDate: "2024-02-01",
        description: "Cryptography, firewalls, intrusion detection systems",
        tags: ["security", "cryptography", "firewall", "ids"],
      },
      {
        id: 8,
        title: "Ethical Hacking & Penetration Testing",
        subject: "Ethical Hacking",
        branch: "CYBER",
        semester: 5,
        fileUrl: "/notes/ethical-hacking.pdf",
        uploaderId: 9,
        uploaderName: "Henry Clark",
        rating: 4.8,
        downloads: 789,
        uploadDate: "2024-02-03",
        description: "Vulnerability assessment, penetration testing methodologies",
        tags: ["hacking", "pentesting", "vulnerability", "security"],
      },
      // MECH Notes
      {
        id: 9,
        title: "Thermodynamics & Heat Transfer",
        subject: "Thermodynamics",
        branch: "MECH",
        semester: 3,
        fileUrl: "/notes/thermodynamics.pdf",
        uploaderId: 10,
        uploaderName: "Ivy Martinez",
        rating: 4.6,
        downloads: 456,
        uploadDate: "2024-02-05",
        description: "Laws of thermodynamics, heat engines, and heat transfer mechanisms",
        tags: ["thermodynamics", "heat-transfer", "engines", "energy"],
      },
      {
        id: 10,
        title: "Manufacturing Processes",
        subject: "Manufacturing",
        branch: "MECH",
        semester: 4,
        fileUrl: "/notes/manufacturing.pdf",
        uploaderId: 11,
        uploaderName: "Jack Wilson",
        rating: 4.5,
        downloads: 567,
        uploadDate: "2024-02-07",
        description: "Casting, machining, welding, and modern manufacturing techniques",
        tags: ["manufacturing", "machining", "welding", "processes"],
      },
      // EEE Notes
      {
        id: 11,
        title: "Power Systems Analysis",
        subject: "Power Systems",
        branch: "EEE",
        semester: 5,
        fileUrl: "/notes/power-systems.pdf",
        uploaderId: 12,
        uploaderName: "Kate Johnson",
        rating: 4.7,
        downloads: 634,
        uploadDate: "2024-02-09",
        description: "Load flow analysis, fault analysis, and power system stability",
        tags: ["power", "systems", "analysis", "stability"],
      },
      {
        id: 12,
        title: "Control Systems Engineering",
        subject: "Control Systems",
        branch: "EEE",
        semester: 4,
        fileUrl: "/notes/control-systems.pdf",
        uploaderId: 13,
        uploaderName: "Liam Davis",
        rating: 4.6,
        downloads: 523,
        uploadDate: "2024-02-11",
        description: "PID controllers, root locus, frequency response analysis",
        tags: ["control", "pid", "root-locus", "frequency"],
      },
      // CIVIL Notes
      {
        id: 13,
        title: "Structural Analysis & Design",
        subject: "Structural Engineering",
        branch: "CIVIL",
        semester: 4,
        fileUrl: "/notes/structural-analysis.pdf",
        uploaderId: 14,
        uploaderName: "Mia Brown",
        rating: 4.8,
        downloads: 445,
        uploadDate: "2024-02-13",
        description: "Beam analysis, frame structures, and reinforced concrete design",
        tags: ["structural", "analysis", "concrete", "design"],
      },
      {
        id: 14,
        title: "Geotechnical Engineering",
        subject: "Geotechnical",
        branch: "CIVIL",
        semester: 5,
        fileUrl: "/notes/geotechnical.pdf",
        uploaderId: 15,
        uploaderName: "Noah Wilson",
        rating: 4.5,
        downloads: 378,
        uploadDate: "2024-02-15",
        description: "Soil mechanics, foundation design, and slope stability",
        tags: ["soil", "foundation", "stability", "geotechnical"],
      },
      // DS Notes
      {
        id: 15,
        title: "Big Data Analytics with Python",
        subject: "Big Data",
        branch: "DS",
        semester: 4,
        fileUrl: "/notes/big-data-python.pdf",
        uploaderId: 16,
        uploaderName: "Olivia Garcia",
        rating: 4.7,
        downloads: 567,
        uploadDate: "2024-02-17",
        description: "Pandas, NumPy, Spark, and distributed computing concepts",
        tags: ["big-data", "python", "pandas", "spark"],
      },
      {
        id: 16,
        title: "Statistical Methods for Data Science",
        subject: "Statistics",
        branch: "DS",
        semester: 3,
        fileUrl: "/notes/statistics-ds.pdf",
        uploaderId: 17,
        uploaderName: "Paul Martinez",
        rating: 4.6,
        downloads: 489,
        uploadDate: "2024-02-19",
        description: "Hypothesis testing, regression analysis, and statistical modeling",
        tags: ["statistics", "regression", "hypothesis", "modeling"],
      },
    ])

    setCourses([
      // CSE Courses
      {
        id: 1,
        title: "C Programming Fundamentals",
        description: "Master the basics of C programming with hands-on projects",
        instructor: "Dr. Smith",
        progress: 85,
        totalLessons: 25,
        completedLessons: 21,
        category: "Programming",
        difficulty: "Beginner",
        branch: "CSE",
        duration: "8 weeks",
      },
      {
        id: 2,
        title: "Data Structures & Algorithms",
        description: "Complete DSA course with implementation in C++ and Java",
        instructor: "Prof. Johnson",
        progress: 70,
        totalLessons: 35,
        completedLessons: 25,
        category: "Programming",
        difficulty: "Intermediate",
        branch: "CSE",
        duration: "12 weeks",
      },
      // AIML Courses
      {
        id: 3,
        title: "Machine Learning Bootcamp",
        description: "Comprehensive ML course with Python and scikit-learn",
        instructor: "Dr. Williams",
        progress: 45,
        totalLessons: 40,
        completedLessons: 18,
        category: "AI/ML",
        difficulty: "Intermediate",
        branch: "AIML",
        duration: "16 weeks",
      },
      {
        id: 4,
        title: "Deep Learning with TensorFlow",
        description: "Neural networks, CNNs, RNNs with practical projects",
        instructor: "Prof. Davis",
        progress: 30,
        totalLessons: 45,
        completedLessons: 14,
        category: "AI/ML",
        difficulty: "Advanced",
        branch: "AIML",
        duration: "20 weeks",
      },
      // ECE Courses
      {
        id: 5,
        title: "Digital Signal Processing",
        description: "DSP fundamentals with MATLAB implementation",
        instructor: "Dr. Brown",
        progress: 60,
        totalLessons: 30,
        completedLessons: 18,
        category: "Electronics",
        difficulty: "Intermediate",
        branch: "ECE",
        duration: "10 weeks",
      },
      {
        id: 6,
        title: "VLSI Design & Verification",
        description: "Complete VLSI design flow with industry tools",
        instructor: "Prof. Wilson",
        progress: 25,
        totalLessons: 38,
        completedLessons: 10,
        category: "Electronics",
        difficulty: "Advanced",
        branch: "ECE",
        duration: "14 weeks",
      },
      // CYBER Courses
      {
        id: 7,
        title: "Cybersecurity Fundamentals",
        description: "Network security, cryptography, and ethical hacking",
        instructor: "Dr. Lee",
        progress: 55,
        totalLessons: 32,
        completedLessons: 18,
        category: "Security",
        difficulty: "Intermediate",
        branch: "CYBER",
        duration: "12 weeks",
      },
      {
        id: 8,
        title: "Advanced Penetration Testing",
        description: "Professional pentesting techniques and tools",
        instructor: "Prof. Clark",
        progress: 40,
        totalLessons: 28,
        completedLessons: 11,
        category: "Security",
        difficulty: "Advanced",
        branch: "CYBER",
        duration: "10 weeks",
      },
    ])

    setQuizzes([
      {
        id: 1,
        title: "C Programming Mastery",
        subject: "C Programming",
        difficulty: "Intermediate",
        timeLimit: 25,
        branch: "CSE",
        questions: [
          {
            id: 1,
            question: "What is the correct syntax to declare a pointer in C?",
            options: ["int *ptr;", "int ptr*;", "*int ptr;", "ptr int*;"],
            correctAnswer: 0,
            explanation: "In C, pointers are declared using the * operator before the variable name.",
          },
          {
            id: 2,
            question: "Which function is used to allocate memory dynamically in C?",
            options: ["alloc()", "malloc()", "memory()", "new()"],
            correctAnswer: 1,
            explanation: "malloc() is the standard library function for dynamic memory allocation in C.",
          },
          {
            id: 3,
            question: "What does the 'sizeof' operator return?",
            options: ["Address of variable", "Value of variable", "Size in bytes", "Type of variable"],
            correctAnswer: 2,
            explanation: "sizeof returns the size of a data type or variable in bytes.",
          },
          {
            id: 4,
            question: "Which header file contains the declaration of malloc()?",
            options: ["<stdio.h>", "<stdlib.h>", "<string.h>", "<memory.h>"],
            correctAnswer: 1,
            explanation: "malloc() is declared in <stdlib.h> header file.",
          },
          {
            id: 5,
            question: "What is the difference between ++i and i++?",
            options: [
              "No difference",
              "++i increments before use, i++ increments after use",
              "++i is faster",
              "i++ is more readable",
            ],
            correctAnswer: 1,
            explanation:
              "++i (pre-increment) increments the value before using it, while i++ (post-increment) uses the current value then increments.",
          },
          {
            id: 6,
            question: "Which of the following is not a valid C data type?",
            options: ["int", "float", "string", "char"],
            correctAnswer: 2,
            explanation: "C doesn't have a built-in 'string' data type. Strings are represented as character arrays.",
          },
          {
            id: 7,
            question: "What is the purpose of the 'const' keyword?",
            options: ["Declare constants", "Make variables immutable", "Optimize code", "All of the above"],
            correctAnswer: 3,
            explanation:
              "The 'const' keyword serves multiple purposes: declaring constants, making variables immutable, and helping with code optimization.",
          },
          {
            id: 8,
            question: "Which loop is guaranteed to execute at least once?",
            options: ["for loop", "while loop", "do-while loop", "nested loop"],
            correctAnswer: 2,
            explanation: "do-while loop checks the condition after executing the loop body, so it runs at least once.",
          },
          {
            id: 9,
            question: "What is the correct way to free dynamically allocated memory?",
            options: ["delete ptr;", "free(ptr);", "remove(ptr);", "dealloc(ptr);"],
            correctAnswer: 1,
            explanation: "free() is the standard function to deallocate memory that was allocated with malloc().",
          },
          {
            id: 10,
            question: "Which operator is used to access structure members through a pointer?",
            options: [".", "->", "*", "&"],
            correctAnswer: 1,
            explanation: "The arrow operator (->) is used to access structure members through a pointer.",
          },
        ],
      },
      {
        id: 2,
        title: "Machine Learning Fundamentals",
        subject: "Machine Learning",
        difficulty: "Intermediate",
        timeLimit: 30,
        branch: "AIML",
        questions: [
          {
            id: 1,
            question: "What is the main goal of supervised learning?",
            options: [
              "Find hidden patterns",
              "Learn from labeled data to make predictions",
              "Reduce dimensionality",
              "Cluster similar data points",
            ],
            correctAnswer: 1,
            explanation:
              "Supervised learning uses labeled training data to learn a mapping from inputs to outputs for making predictions.",
          },
          {
            id: 2,
            question: "Which algorithm is best for linear classification problems?",
            options: ["K-Means", "Linear SVM", "DBSCAN", "Apriori"],
            correctAnswer: 1,
            explanation:
              "Linear SVM (Support Vector Machine) is specifically designed for linear classification problems.",
          },
          {
            id: 3,
            question: "What is overfitting in machine learning?",
            options: [
              "Model performs well on training data but poorly on test data",
              "Model performs poorly on both training and test data",
              "Model is too simple",
              "Model has too few parameters",
            ],
            correctAnswer: 0,
            explanation:
              "Overfitting occurs when a model learns the training data too well, including noise, leading to poor generalization.",
          },
          {
            id: 4,
            question: "Which metric is commonly used for classification problems?",
            options: ["Mean Squared Error", "R-squared", "Accuracy", "Mean Absolute Error"],
            correctAnswer: 2,
            explanation:
              "Accuracy (correct predictions / total predictions) is a fundamental metric for classification problems.",
          },
          {
            id: 5,
            question: "What is the purpose of cross-validation?",
            options: [
              "Increase training speed",
              "Reduce overfitting and assess model performance",
              "Visualize data",
              "Clean data",
            ],
            correctAnswer: 1,
            explanation:
              "Cross-validation helps assess how well a model generalizes to unseen data and reduces overfitting.",
          },
          {
            id: 6,
            question: "Which of the following is an unsupervised learning algorithm?",
            options: ["Linear Regression", "Decision Tree", "K-Means Clustering", "Logistic Regression"],
            correctAnswer: 2,
            explanation:
              "K-Means is an unsupervised learning algorithm used for clustering data without labeled examples.",
          },
          {
            id: 7,
            question: "What is feature scaling?",
            options: [
              "Adding new features",
              "Removing irrelevant features",
              "Normalizing feature values to similar ranges",
              "Selecting the best features",
            ],
            correctAnswer: 2,
            explanation:
              "Feature scaling normalizes features to similar ranges, preventing features with larger scales from dominating.",
          },
          {
            id: 8,
            question: "Which activation function is commonly used in hidden layers of neural networks?",
            options: ["Sigmoid", "ReLU", "Linear", "Step"],
            correctAnswer: 1,
            explanation:
              "ReLU (Rectified Linear Unit) is widely used in hidden layers due to its simplicity and effectiveness in avoiding vanishing gradients.",
          },
          {
            id: 9,
            question: "What is the bias-variance tradeoff?",
            options: [
              "Balance between model complexity and performance",
              "Balance between training time and accuracy",
              "Balance between precision and recall",
              "Balance between supervised and unsupervised learning",
            ],
            correctAnswer: 0,
            explanation:
              "The bias-variance tradeoff involves balancing model complexity: high bias (underfitting) vs high variance (overfitting).",
          },
          {
            id: 10,
            question: "Which technique is used to handle missing data?",
            options: ["Imputation", "Normalization", "Regularization", "Dimensionality reduction"],
            correctAnswer: 0,
            explanation:
              "Imputation involves filling in missing values using various strategies like mean, median, or more sophisticated methods.",
          },
        ],
      },
      {
        id: 3,
        title: "Network Security Essentials",
        subject: "Network Security",
        difficulty: "Intermediate",
        timeLimit: 20,
        branch: "CYBER",
        questions: [
          {
            id: 1,
            question: "What is the primary purpose of a firewall?",
            options: [
              "Encrypt data",
              "Filter network traffic based on security rules",
              "Detect viruses",
              "Backup data",
            ],
            correctAnswer: 1,
            explanation:
              "A firewall monitors and controls incoming and outgoing network traffic based on predetermined security rules.",
          },
          {
            id: 2,
            question: "Which encryption algorithm is considered most secure for current use?",
            options: ["DES", "3DES", "AES", "RC4"],
            correctAnswer: 2,
            explanation:
              "AES (Advanced Encryption Standard) is currently the most widely used and secure symmetric encryption algorithm.",
          },
          {
            id: 3,
            question: "What does VPN stand for?",
            options: [
              "Virtual Private Network",
              "Very Private Network",
              "Verified Public Network",
              "Virtual Public Network",
            ],
            correctAnswer: 0,
            explanation:
              "VPN stands for Virtual Private Network, which creates a secure connection over a public network.",
          },
          {
            id: 4,
            question: "Which attack involves overwhelming a server with traffic?",
            options: ["Phishing", "DDoS", "SQL Injection", "Cross-site Scripting"],
            correctAnswer: 1,
            explanation:
              "DDoS (Distributed Denial of Service) attacks overwhelm servers with massive amounts of traffic to make them unavailable.",
          },
          {
            id: 5,
            question: "What is the purpose of digital signatures?",
            options: ["Encrypt messages", "Verify authenticity and integrity", "Hide sender identity", "Compress data"],
            correctAnswer: 1,
            explanation:
              "Digital signatures provide authentication (verifying sender) and integrity (ensuring message hasn't been tampered with).",
          },
          {
            id: 6,
            question: "Which protocol is used for secure web browsing?",
            options: ["HTTP", "HTTPS", "FTP", "SMTP"],
            correctAnswer: 1,
            explanation:
              "HTTPS (HTTP Secure) uses SSL/TLS encryption to provide secure communication over the internet.",
          },
          {
            id: 7,
            question: "What is a honeypot in cybersecurity?",
            options: [
              "A type of malware",
              "A decoy system to attract attackers",
              "An encryption method",
              "A backup system",
            ],
            correctAnswer: 1,
            explanation: "A honeypot is a decoy system designed to attract and detect unauthorized access attempts.",
          },
          {
            id: 8,
            question: "Which of the following is a symmetric encryption algorithm?",
            options: ["RSA", "ECC", "AES", "Diffie-Hellman"],
            correctAnswer: 2,
            explanation:
              "AES is a symmetric encryption algorithm where the same key is used for both encryption and decryption.",
          },
          {
            id: 9,
            question: "What is the main vulnerability in WEP encryption?",
            options: ["Too slow", "Weak key management and IV reuse", "Too complex", "Not widely supported"],
            correctAnswer: 1,
            explanation:
              "WEP has weak key management and reuses initialization vectors (IVs), making it vulnerable to attacks.",
          },
          {
            id: 10,
            question: "Which tool is commonly used for network packet analysis?",
            options: ["Nmap", "Wireshark", "Metasploit", "John the Ripper"],
            correctAnswer: 1,
            explanation:
              "Wireshark is a popular network protocol analyzer used for capturing and analyzing network packets.",
          },
        ],
      },
      {
        id: 4,
        title: "Digital Signal Processing Quiz",
        subject: "DSP",
        difficulty: "Advanced",
        timeLimit: 35,
        branch: "ECE",
        questions: [
          {
            id: 1,
            question: "What is the Nyquist sampling theorem?",
            options: [
              "Sample rate must be twice the highest frequency",
              "Sample rate must equal the highest frequency",
              "Sample rate must be half the highest frequency",
              "Sample rate is independent of frequency",
            ],
            correctAnswer: 0,
            explanation:
              "The Nyquist theorem states that the sampling rate must be at least twice the highest frequency component to avoid aliasing.",
          },
          {
            id: 2,
            question: "Which transform is used to analyze frequency content of discrete signals?",
            options: ["Fourier Transform", "Laplace Transform", "Z-Transform", "Discrete Fourier Transform"],
            correctAnswer: 3,
            explanation:
              "The Discrete Fourier Transform (DFT) is used to analyze the frequency content of discrete-time signals.",
          },
          {
            id: 3,
            question: "What is aliasing in digital signal processing?",
            options: [
              "Signal amplification",
              "Frequency components appearing at wrong frequencies due to undersampling",
              "Signal attenuation",
              "Phase shift",
            ],
            correctAnswer: 1,
            explanation:
              "Aliasing occurs when high-frequency components appear as lower frequencies due to insufficient sampling rate.",
          },
          {
            id: 4,
            question: "Which filter type allows low frequencies to pass through?",
            options: ["High-pass filter", "Low-pass filter", "Band-pass filter", "Band-stop filter"],
            correctAnswer: 1,
            explanation:
              "A low-pass filter allows frequencies below a certain cutoff frequency to pass while attenuating higher frequencies.",
          },
          {
            id: 5,
            question: "What is the Z-transform used for?",
            options: [
              "Continuous-time signal analysis",
              "Discrete-time signal analysis",
              "Image processing",
              "Audio compression",
            ],
            correctAnswer: 1,
            explanation:
              "The Z-transform is the discrete-time equivalent of the Laplace transform, used for analyzing discrete-time systems.",
          },
          {
            id: 6,
            question: "Which window function minimizes spectral leakage?",
            options: ["Rectangular", "Hamming", "Hanning", "Kaiser"],
            correctAnswer: 3,
            explanation:
              "The Kaiser window provides the best control over spectral leakage and can be optimized for specific applications.",
          },
          {
            id: 7,
            question: "What is the main advantage of FIR filters over IIR filters?",
            options: [
              "Lower computational complexity",
              "Linear phase response",
              "Smaller memory requirements",
              "Higher efficiency",
            ],
            correctAnswer: 1,
            explanation:
              "FIR filters have a linear phase response, which is important in applications where phase distortion must be avoided.",
          },
        ],
      },
    ])

    setForumPosts([
      {
        id: 1,
        title: "Best Resources for Learning React",
        content: "I'm looking for the best online resources to learn React. Any recommendations?",
        author: "Alice Johnson",
        authorId: 2,
        replies: 5,
        votes: 12,
        timestamp: "2024-02-20T10:30:00",
        tags: ["react", "javascript", "frontend"],
      },
      {
        id: 2,
        title: "Tips for Improving Code Efficiency in Python",
        content: "What are some effective tips for writing more efficient Python code?",
        author: "Bob Smith",
        authorId: 3,
        replies: 8,
        votes: 18,
        timestamp: "2024-02-21T14:45:00",
        tags: ["python", "efficiency", "optimization"],
      },
      {
        id: 3,
        title: "How to Secure a Node.js Application",
        content: "I need advice on securing my Node.js application. What are the best practices?",
        author: "Carol Davis",
        authorId: 4,
        replies: 3,
        votes: 7,
        timestamp: "2024-02-22T09:15:00",
        tags: ["nodejs", "security", "backend"],
      },
      {
        id: 4,
        title: "Understanding Data Structures in C++",
        content: "Can anyone explain the different types of data structures in C++ with examples?",
        author: "David Wilson",
        authorId: 5,
        replies: 6,
        votes: 14,
        timestamp: "2024-02-23T16:20:00",
        tags: ["c++", "data-structures", "algorithms"],
      },
      {
        id: 5,
        title: "Best Practices for Agile Development",
        content: "What are the key best practices to follow when using Agile development methodologies?",
        author: "Emma Brown",
        authorId: 6,
        replies: 4,
        votes: 9,
        timestamp: "2024-02-24T11:50:00",
        tags: ["agile", "development", "methodology"],
      },
    ])

    setCareerResources([
      {
        id: 1,
        title: "Software Engineer Internship at Google",
        description: "Exciting internship opportunity to work on cutting-edge projects at Google.",
        category: "Internship",
        icon: "💻",
        content: [
          "Work on real-world projects with experienced engineers",
          "Gain hands-on experience with Google's technologies",
          "Participate in team meetings and code reviews",
        ],
      },
      {
        id: 2,
        title: "Full-Stack Developer Role at Microsoft",
        description: "Join Microsoft as a full-stack developer and build innovative solutions.",
        category: "Full-Time",
        icon: "🏢",
        content: [
          "Develop and maintain web applications using modern frameworks",
          "Collaborate with cross-functional teams to deliver high-quality software",
          "Participate in the design and architecture of new features",
        ],
      },
      {
        id: 3,
        title: "Data Scientist Position at Amazon",
        description: "Amazon is looking for a data scientist to analyze and interpret complex data.",
        category: "Full-Time",
        icon: "📊",
        content: [
          "Apply machine learning techniques to solve business problems",
          "Develop and implement data-driven solutions",
          "Communicate findings and recommendations to stakeholders",
        ],
      },
      {
        id: 4,
        title: "Cybersecurity Analyst at IBM",
        description: "Protect IBM's systems and data as a cybersecurity analyst.",
        category: "Full-Time",
        icon: "🔒",
        content: [
          "Monitor and analyze security events",
          "Investigate and respond to security incidents",
          "Implement security controls and best practices",
        ],
      },
      {
        id: 5,
        title: "AI Research Scientist at OpenAI",
        description: "Contribute to the advancement of artificial intelligence at OpenAI.",
        category: "Research",
        icon: "🤖",
        content: [
          "Conduct research in machine learning and deep learning",
          "Develop new algorithms and models",
          "Publish research papers and present findings at conferences",
        ],
      },
    ])

    setCurrentUser({
      id: 1,
      name: "John Doe",
      email: "john.doe@example.com",
      branch: "CSE",
      semester: 6,
      badges: ["Quiz Master", "Note Contributor", "Discussion Leader", "Code Warrior"],
      points: 2450,
      level: "Advanced",
      streak: 15,
      coursesCompleted: 5,
      rank: 12,
    })
  }

  const handleLogin = () => {
    if (loginForm.email && loginForm.password) {
      setCurrentUser({
        id: 1,
        name: "John Doe",
        email: loginForm.email,
        branch: "CSE",
        semester: 6,
        badges: ["Quiz Master", "Note Contributor", "Discussion Leader", "Code Warrior"],
        points: 2450,
        level: "Advanced",
        streak: 15,
        coursesCompleted: 5,
        rank: 12,
      })
      setIsLoggedIn(true)
    }
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setCurrentUser(null)
    setActiveTab("dashboard")
  }

  const handleUploadNote = () => {
    if (uploadForm.title && uploadForm.subject && uploadForm.branch && uploadForm.file) {
      const newNote: Note = {
        id: notes.length + 1,
        title: uploadForm.title,
        subject: uploadForm.subject,
        branch: uploadForm.branch,
        semester: Number.parseInt(uploadForm.semester),
        fileUrl: `/notes/${uploadForm.file.name}`,
        uploaderId: currentUser?.id || 1,
        uploaderName: currentUser?.name || "Anonymous",
        rating: 0,
        downloads: 0,
        uploadDate: new Date().toISOString().split("T")[0],
        description: uploadForm.description,
        tags: uploadForm.tags.split(",").map((tag) => tag.trim()),
      }
      setNotes([...notes, newNote])
      setUploadForm({
        title: "",
        subject: "",
        branch: "",
        semester: "",
        description: "",
        tags: "",
        file: null,
      })
      setShowUploadForm(false)
      // Award points for uploading
      if (currentUser) {
        setCurrentUser({
          ...currentUser,
          points: currentUser.points + 50,
        })
      }
    }
  }

  const handleStartQuiz = (quiz: Quiz) => {
    setCurrentQuiz(quiz)
    setQuizAnswers(new Array(quiz.questions.length).fill(-1))
    setQuizResults(null)
  }

  const handleQuizAnswer = (questionIndex: number, answerIndex: number) => {
    const newAnswers = [...quizAnswers]
    newAnswers[questionIndex] = answerIndex
    setQuizAnswers(newAnswers)
  }

  const handleSubmitQuiz = () => {
    if (!currentQuiz) return

    let correctAnswers = 0
    const results = currentQuiz.questions.map((question, index) => {
      const isCorrect = quizAnswers[index] === question.correctAnswer
      if (isCorrect) correctAnswers++
      return {
        questionIndex: index,
        userAnswer: quizAnswers[index],
        correctAnswer: question.correctAnswer,
        isCorrect,
        explanation: question.explanation,
      }
    })

    const score = Math.round((correctAnswers / currentQuiz.questions.length) * 100)
    const passed = score >= 70

    setQuizResults({
      score,
      correctAnswers,
      totalQuestions: currentQuiz.questions.length,
      passed,
      results,
    })

    // Award points and badges
    if (currentUser && passed) {
      const pointsEarned = score >= 90 ? 100 : score >= 80 ? 75 : 50
      const newBadges = [...currentUser.badges]

      if (score >= 90 && !newBadges.includes("Quiz Master")) {
        newBadges.push("Quiz Master")
      }
      if (score === 100 && !newBadges.includes("Perfect Score")) {
        newBadges.push("Perfect Score")
      }

      setCurrentUser({
        ...currentUser,
        points: currentUser.points + pointsEarned,
        badges: newBadges,
        streak: currentUser.streak + 1,
      })
    }
  }

  const handleSendMessage = async () => {
    if (!aiInput.trim()) return

    const userMessage = { role: "user", content: aiInput }
    setAiMessages((prev) => [...prev, userMessage])
    setIsAiLoading(true)
    const currentInput = aiInput
    setAiInput("")

    try {
      console.log("[v0] Sending message to API:", currentInput.substring(0, 50) + "...")

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: currentInput }),
      })

      console.log("[v0] API response status:", response.status)

      const data = await response.json()
      console.log("[v0] API response data:", data)

      if (!response.ok) {
        throw new Error(`API returned ${response.status}: ${data.error || "Unknown error"}`)
      }

      const aiMessage = { role: "assistant", content: data.message }
      setAiMessages((prev) => [...prev, aiMessage])
    } catch (error) {
      console.error("[v0] AI chat error:", error)
      const errorMessage = {
        role: "assistant",
        content: "I'm here to help with your studies! I can assist with programming, algorithms, career guidance, and more. What would you like to learn about?",
      }
      setAiMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsAiLoading(false)
    }
  }

  const handleCreateDiscussion = () => {
    if (newDiscussion.title && newDiscussion.content) {
      const discussion: ForumPost = {
        id: forumPosts.length + 1,
        title: newDiscussion.title,
        content: newDiscussion.content,
        author: currentUser?.name || "Anonymous",
        authorId: currentUser?.id || 1,
        replies: 0,
        votes: 0,
        timestamp: new Date().toISOString(),
        tags: newDiscussion.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter((tag) => tag),
      }
      setForumPosts([...forumPosts, discussion])
      setNewDiscussion({ title: "", content: "", tags: "" })
      setShowNewDiscussion(false)

      // Award points for creating discussion
      if (currentUser) {
        setCurrentUser({
          ...currentUser,
          points: currentUser.points + 25,
        })
      }
    }
  }

  const filteredNotes = notes.filter((note) => {
    const matchesSearch =
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    const matchesBranch = selectedBranch === "all" || !selectedBranch || note.branch === selectedBranch
    const matchesSemester =
      selectedSemester === "all" || !selectedSemester || note.semester.toString() === selectedSemester
    return matchesSearch && matchesBranch && matchesSemester
  })

  if (!isLoggedIn) {
    return (
      <div
        className={`min-h-screen transition-colors duration-300 ${
          isDarkMode
            ? "bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900" // Updated login page background
            : "bg-gradient-to-br from-blue-50 via-indigo-50 to-teal-50"
        }`}
      >
        <div className="container mx-auto px-4 py-8 flex items-center justify-center min-h-screen">
          <Card
            className={`w-full max-w-md shadow-2xl border-0 ${
              isDarkMode ? "bg-slate-800/90 backdrop-blur-sm" : "bg-white/90 backdrop-blur-sm" // Updated login card background
            }`}
          >
            <CardHeader className="text-center space-y-4">
              <div className="flex justify-center">
                <div
                  className={`p-4 rounded-full ${
                    isDarkMode
                      ? "bg-gradient-to-r from-blue-600 to-teal-600" // Updated login logo gradient
                      : "bg-gradient-to-r from-blue-500 to-teal-500"
                  }`}
                >
                  <GraduationCap className="h-8 w-8 text-white" />
                </div>
              </div>
              <div>
                <CardTitle
                  className={`text-3xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent`} // Updated login title gradient
                >
                  StudyHub
                </CardTitle>
                <CardDescription className={isDarkMode ? "text-gray-300" : "text-gray-600"}>
                  Your Ultimate Learning Platform
                </CardDescription>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsDarkMode(!isDarkMode)}
                className={`absolute top-4 right-4 ${
                  isDarkMode ? "text-gray-300 hover:text-white" : "text-gray-600 hover:text-gray-900"
                }`}
              >
                {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className={`font-medium ${isDarkMode ? "text-gray-200" : "text-gray-700"}`}>
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={loginForm.email}
                  onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                  className={isDarkMode ? "bg-gray-700 border-gray-600 text-white" : ""}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password" className={`font-medium ${isDarkMode ? "text-gray-200" : "text-gray-700"}`}>
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={loginForm.password}
                  onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                  className={isDarkMode ? "bg-gray-700 border-gray-600 text-white" : ""}
                />
              </div>
              <Button
                onClick={handleLogin}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium border-0"
              >
                Sign In
              </Button>
              <div className="text-center">
                <p className={`text-sm ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}>
                  Demo credentials: any email/password
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        isDarkMode
          ? "bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900" // Updated to professional blue gradient for dark mode
          : "bg-gradient-to-br from-blue-50 via-indigo-50 to-teal-50" // Updated to calming blue-teal gradient for light mode
      }`}
    >
      {/* Header */}
      <header
        className={`sticky top-0 z-50 border-b backdrop-blur-sm ${
          isDarkMode ? "bg-slate-900/90 border-slate-700" : "bg-white/90 border-gray-200" // Updated header colors to match new theme
        }`}
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div
                className={`p-2 rounded-lg ${
                  isDarkMode
                    ? "bg-gradient-to-r from-blue-600 to-teal-600" // Updated logo gradient to blue-teal
                    : "bg-gradient-to-r from-blue-500 to-teal-500"
                }`}
              >
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1
                  className={`text-2xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent`} // Updated title gradient to blue-teal
                >
                  StudyHub
                </h1>
                <p className={`text-sm ${isDarkMode ? "text-gray-400" : "text-gray-600"}`}>
                  Welcome back, {currentUser?.name}!
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Trophy className="h-4 w-4 text-yellow-500" />
                <span className={`font-semibold ${isDarkMode ? "text-white" : "text-gray-900"}`}>
                  {currentUser?.points} pts
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Target className="h-4 w-4 text-orange-500" />
                <span className={`font-semibold ${isDarkMode ? "text-white" : "text-gray-900"}`}>
                  {currentUser?.streak} day streak
                </span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsDarkMode(!isDarkMode)}
                className={isDarkMode ? "text-gray-300 hover:text-white" : "text-gray-600 hover:text-gray-900"}
              >
                {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                className={isDarkMode ? "text-gray-300 hover:text-white" : "text-gray-600 hover:text-gray-900"}
              >
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList
            className={`grid w-full grid-cols-7 ${
              isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
            }`}
          >
            <TabsTrigger value="dashboard" className="flex items-center space-x-2">
              <Home className="h-4 w-4" />
              <span className="hidden sm:inline">Dashboard</span>
            </TabsTrigger>
            <TabsTrigger value="notes" className="flex items-center space-x-2">
              <BookOpen className="h-4 w-4" />
              <span className="hidden sm:inline">Notes</span>
            </TabsTrigger>
            <TabsTrigger value="courses" className="flex items-center space-x-2">
              <Play className="h-4 w-4" />
              <span className="hidden sm:inline">Courses</span>
            </TabsTrigger>
            <TabsTrigger value="quizzes" className="flex items-center space-x-2">
              <Brain className="h-4 w-4" />
              <span className="hidden sm:inline">Quizzes</span>
            </TabsTrigger>
            <TabsTrigger value="community" className="flex items-center space-x-2">
              <Users className="h-4 w-4" />
              <span className="hidden sm:inline">Community</span>
            </TabsTrigger>
            <TabsTrigger value="career" className="flex items-center space-x-2">
              <Briefcase className="h-4 w-4" />
              <span className="hidden sm:inline">Career</span>
            </TabsTrigger>
            <TabsTrigger value="ai" className="flex items-center space-x-2">
              <Bot className="h-4 w-4" />
              <span className="hidden sm:inline">AI Tutor</span>
            </TabsTrigger>
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className={`${isDarkMode ? "bg-slate-800/50 border-slate-600" : "bg-white"} shadow-lg`}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className={`text-sm font-medium ${isDarkMode ? "text-slate-200" : "text-gray-600"}`}>
                        Total Points
                      </p>
                      <p className={`text-3xl font-bold ${isDarkMode ? "text-slate-50" : "text-gray-900"}`}>
                        {currentUser?.points}
                      </p>
                    </div>
                    <div className="p-3 bg-gradient-to-r from-blue-500 to-teal-500 rounded-full">
                      <Trophy className="h-6 w-6 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className={`${isDarkMode ? "bg-slate-800/50 border-slate-600" : "bg-white"} shadow-lg`}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className={`text-sm font-medium ${isDarkMode ? "text-slate-200" : "text-gray-600"}`}>
                        Current Streak
                      </p>
                      <p className={`text-3xl font-bold ${isDarkMode ? "text-slate-50" : "text-gray-900"}`}>
                        {currentUser?.streak} days
                      </p>
                    </div>
                    <div className="p-3 bg-gradient-to-r from-blue-500 to-teal-500 rounded-full">
                      <Flame className="h-6 w-6 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className={`${isDarkMode ? "bg-slate-800/50 border-slate-600" : "bg-white"} shadow-lg`}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className={`text-sm font-medium ${isDarkMode ? "text-slate-200" : "text-gray-600"}`}>
                        Courses Completed
                      </p>
                      <p className={`text-3xl font-bold ${isDarkMode ? "text-slate-50" : "text-gray-900"}`}>
                        {currentUser?.coursesCompleted}
                      </p>
                    </div>
                    <div className="p-3 bg-gradient-to-r from-blue-500 to-teal-500 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className={`${isDarkMode ? "bg-slate-800/50 border-slate-600" : "bg-white"} shadow-lg`}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className={`text-sm font-medium ${isDarkMode ? "text-slate-200" : "text-gray-600"}`}>
                        Global Rank
                      </p>
                      <p className={`text-3xl font-bold ${isDarkMode ? "text-slate-50" : "text-gray-900"}`}>
                        #{currentUser?.rank}
                      </p>
                    </div>
                    <div className="p-3 bg-gradient-to-r from-blue-500 to-teal-500 rounded-full">
                      <Award className="h-6 w-6 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity & Achievements */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className={`${isDarkMode ? "bg-slate-800 border-slate-700" : "bg-white"} shadow-lg`}>
                <CardHeader>
                  <CardTitle className={`flex items-center space-x-2 ${isDarkMode ? "text-white" : "text-gray-900"}`}>
                    <Award className="h-5 w-5" />
                    <span>Your Achievements</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {currentUser?.badges.map((badge, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <div className="p-2 bg-gradient-to-r from-blue-500 to-teal-500 rounded-full">
                          <Trophy className="h-4 w-4 text-white" />
                        </div>
                        <div>
                          <p className={`font-medium ${isDarkMode ? "text-white" : "text-gray-900"}`}>{badge}</p>
                          <p className={`text-sm ${isDarkMode ? "text-gray-400" : "text-gray-600"}`}>
                            Achievement unlocked!
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className={`${isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white"} shadow-lg`}>
                <CardHeader>
                  <CardTitle className={`flex items-center space-x-2 ${isDarkMode ? "text-white" : "text-gray-900"}`}>
                    <Rocket className="h-5 w-5" />
                    <span>Continue Learning</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {courses.slice(0, 3).map((course) => (
                      <div key={course.id} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <p className={`font-medium ${isDarkMode ? "text-white" : "text-gray-900"}`}>{course.title}</p>
                          <Badge variant="secondary" className="text-xs">
                            {course.progress}%
                          </Badge>
                        </div>
                        <Progress value={course.progress} className="h-2" />
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setSelectedCourse(course)
                            setActiveTab("courses")
                          }}
                          className="w-full"
                        >
                          Continue Learning
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Notes Tab */}
          <TabsContent value="notes" className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <div className="flex-1 space-y-4 sm:space-y-0 sm:flex sm:items-center sm:space-x-4">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search notes..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className={`pl-10 ${isDarkMode ? "bg-gray-800 border-gray-700 text-white" : ""}`}
                  />
                </div>
                <Select value={selectedBranch} onValueChange={setSelectedBranch}>
                  <SelectTrigger
                    className={`w-full sm:w-40 ${isDarkMode ? "bg-gray-800 border-gray-700 text-white" : ""}`}
                  >
                    <SelectValue placeholder="Branch" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Branches</SelectItem>
                    {branches.map((branch) => (
                      <SelectItem key={branch.code} value={branch.code}>
                        {branch.code}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={selectedSemester} onValueChange={setSelectedSemester}>
                  <SelectTrigger
                    className={`w-full sm:w-32 ${isDarkMode ? "bg-gray-800 border-gray-700 text-white" : ""}`}
                  >
                    <SelectValue placeholder="Semester" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                      <SelectItem key={sem} value={sem.toString()}>
                        Sem {sem}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button
                onClick={() => setShowUploadForm(true)}
                className="bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white" // Updated upload button gradient to honey
              >
                <Upload className="h-4 w-4 mr-2" />
                Upload Note
              </Button>
            </div>

            {/* Upload Form Modal */}
            {showUploadForm && (
              <Card className={`${isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white"} shadow-xl`}>
                <CardHeader>
                  <CardTitle className={isDarkMode ? "text-white" : "text-gray-900"}>Upload New Note</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className={isDarkMode ? "text-gray-200" : "text-gray-700"}>Title</Label>
                      <Input
                        value={uploadForm.title}
                        onChange={(e) => setUploadForm({ ...uploadForm, title: e.target.value })}
                        placeholder="Enter note title"
                        className={isDarkMode ? "bg-gray-700 border-gray-600 text-white" : ""}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className={isDarkMode ? "text-gray-200" : "text-gray-700"}>Subject</Label>
                      <Input
                        value={uploadForm.subject}
                        onChange={(e) => setUploadForm({ ...uploadForm, subject: e.target.value })}
                        placeholder="Enter subject"
                        className={isDarkMode ? "bg-gray-700 border-gray-600 text-white" : ""}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className={isDarkMode ? "text-gray-200" : "text-gray-700"}>Branch</Label>
                      <Select
                        value={uploadForm.branch}
                        onChange={(value) => setUploadForm({ ...uploadForm, branch: value })}
                      >
                        <SelectTrigger className={isDarkMode ? "bg-gray-700 border-gray-600 text-white" : ""}>
                          <SelectValue placeholder="Select branch" />
                        </SelectTrigger>
                        <SelectContent>
                          {branches.map((branch) => (
                            <SelectItem key={branch.code} value={branch.code}>
                              {branch.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label className={isDarkMode ? "text-gray-200" : "text-gray-700"}>Semester</Label>
                      <Select
                        value={uploadForm.semester}
                        onChange={(value) => setUploadForm({ ...uploadForm, semester: value })}
                      >
                        <SelectTrigger className={isDarkMode ? "bg-gray-700 border-gray-600 text-white" : ""}>
                          <SelectValue placeholder="Select semester" />
                        </SelectTrigger>
                        <SelectContent>
                          {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                            <SelectItem key={sem} value={sem.toString()}>
                              Semester {sem}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className={isDarkMode ? "text-gray-200" : "text-gray-700"}>Description</Label>
                    <Textarea
                      value={uploadForm.description}
                      onChange={(e) => setUploadForm({ ...uploadForm, description: e.target.value })}
                      placeholder="Describe your note..."
                      className={isDarkMode ? "bg-gray-700 border-gray-600 text-white" : ""}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className={isDarkMode ? "text-gray-200" : "text-gray-700"}>Tags (comma separated)</Label>
                    <Input
                      value={uploadForm.tags}
                      onChange={(e) => setUploadForm({ ...uploadForm, tags: e.target.value })}
                      placeholder="Enter tags"
                      className={isDarkMode ? "bg-gray-700 border-gray-600 text-white" : ""}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className={isDarkMode ? "text-gray-200" : "text-gray-700"}>Upload File</Label>
                    <Input
                      type="file"
                      onChange={(e) => {
                        if (e.target.files && e.target.files.length > 0) {
                          setUploadForm({ ...uploadForm, file: e.target.files[0] })
                        }
                      }}
                      className={isDarkMode ? "bg-gray-700 border-gray-600 text-white" : ""}
                    />
                  </div>
                  <div className="flex justify-end space-x-2">
                    <Button variant="ghost" onClick={() => setShowUploadForm(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleUploadNote} className="bg-blue-600 hover:bg-blue-700 text-white">
                      Upload
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {filteredNotes.length === 0 ? (
              <Card className={`${isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white"} shadow-md`}>
                <CardContent className="py-8 text-center">
                  <p className={isDarkMode ? "text-gray-300" : "text-gray-500"}>
                    No notes found. Upload your first note!
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredNotes.map((note) => (
                  <Card
                    key={note.id}
                    className={`${isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white"} shadow-md`}
                  >
                    <CardHeader>
                      <CardTitle className={isDarkMode ? "text-white" : "text-gray-900"}>{note.title}</CardTitle>
                      <CardDescription className={isDarkMode ? "text-gray-400" : "text-gray-600"}>
                        {note.subject} - Sem {note.semester}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <FileText className="h-4 w-4 text-blue-500" />
                        <span className={isDarkMode ? "text-gray-300" : "text-gray-700"}>
                          {note.description.substring(0, 80)}...
                        </span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Download className="h-4 w-4 text-green-500" />
                        <span className={isDarkMode ? "text-gray-300" : "text-gray-700"}>
                          {note.downloads} Downloads
                        </span>
                        <Star className="h-4 w-4 text-yellow-500" />
                        <span className={isDarkMode ? "text-gray-300" : "text-gray-700"}>{note.rating} Rating</span>
                      </div>
                      <div className="flex space-x-2">
                        {note.tags.map((tag) => (
                          <Badge key={tag} variant="secondary">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <Button
                        variant="outline"
                        className="w-full bg-transparent"
                        onClick={() => window.open(note.fileUrl, "_blank")}
                      >
                        View Note
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Courses Tab */}
          <TabsContent value="courses" className="space-y-6">
            {selectedCourse ? (
              <Card className={`${isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white"} shadow-lg`}>
                <CardHeader>
                  <CardTitle className={isDarkMode ? "text-white" : "text-gray-900"}>{selectedCourse.title}</CardTitle>
                  <CardDescription className={isDarkMode ? "text-gray-400" : "text-gray-600"}>
                    {selectedCourse.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Users className="h-4 w-4 text-blue-500" />
                    <span className={isDarkMode ? "text-gray-300" : "text-gray-700"}>
                      Instructor: {selectedCourse.instructor}
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Clock className="h-4 w-4 text-green-500" />
                    <span className={isDarkMode ? "text-gray-300" : "text-gray-700"}>
                      Duration: {selectedCourse.duration}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className={isDarkMode ? "text-white" : "text-gray-900"}>Progress</span>
                      <Badge variant="secondary">{selectedCourse.progress}%</Badge>
                    </div>
                    <Progress value={selectedCourse.progress} className="h-2" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className={isDarkMode ? "text-gray-300" : "text-gray-700"}>
                      {selectedCourse.completedLessons} / {selectedCourse.totalLessons} Lessons Completed
                    </span>
                    <Button variant="outline">Continue</Button>
                  </div>
                  <Button onClick={() => setSelectedCourse(null)} variant="ghost">
                    Back to Courses
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {courses.map((course) => (
                  <Card
                    key={course.id}
                    className={`${isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white"} shadow-md`}
                  >
                    <CardHeader>
                      <CardTitle className={isDarkMode ? "text-white" : "text-gray-900"}>{course.title}</CardTitle>
                      <CardDescription className={isDarkMode ? "text-gray-400" : "text-gray-600"}>
                        {course.description.substring(0, 80)}...
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <Users className="h-4 w-4 text-blue-500" />
                        <span className={isDarkMode ? "text-gray-300" : "text-gray-700"}>{course.instructor}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-green-500" />
                        <span className={isDarkMode ? "text-gray-300" : "text-gray-700"}>{course.duration}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <Badge variant="secondary">{course.category}</Badge>
                        <Badge variant="outline">{course.difficulty}</Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className={isDarkMode ? "text-white" : "text-gray-900"}>Progress</span>
                          <Badge variant="secondary">{course.progress}%</Badge>
                        </div>
                        <Progress value={course.progress} className="h-2" />
                      </div>
                      <Button
                        variant="outline"
                        className="w-full bg-transparent"
                        onClick={() => setSelectedCourse(course)}
                      >
                        View Course
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Quizzes Tab */}
          <TabsContent value="quizzes" className="space-y-6">
            {currentQuiz ? (
              quizResults ? (
                <Card className={`${isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white"} shadow-lg`}>
                  <CardHeader>
                    <CardTitle className={isDarkMode ? "text-white" : "text-gray-900"}>
                      Quiz Results: {currentQuiz.title}
                    </CardTitle>
                    <CardDescription className={isDarkMode ? "text-gray-400" : "text-gray-600"}>
                      You scored {quizResults.score}%
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className={isDarkMode ? "text-gray-300" : "text-gray-700"}>
                      Correct Answers: {quizResults.correctAnswers} / {quizResults.totalQuestions}
                    </p>
                    <Badge variant={quizResults.passed ? "success" : "destructive"}>
                      {quizResults.passed ? "Passed" : "Failed"}
                    </Badge>
                    <div className="space-y-2">
                      {quizResults.results.map((result) => (
                        <div key={result.questionIndex} className="space-y-1">
                          <p className={isDarkMode ? "text-white" : "text-gray-900"}>
                            Question {result.questionIndex + 1}: {currentQuiz.questions[result.questionIndex].question}
                          </p>
                          <p className={isDarkMode ? "text-gray-300" : "text-gray-700"}>
                            Your Answer: {currentQuiz.questions[result.questionIndex].options[result.userAnswer]}
                          </p>
                          <p className={isDarkMode ? "text-gray-300" : "text-gray-700"}>
                            Correct Answer: {currentQuiz.questions[result.questionIndex].options[result.correctAnswer]}
                          </p>
                          <p className={isDarkMode ? "text-gray-300" : "text-gray-700"}>
                            Explanation: {result.explanation}
                          </p>
                          <Badge variant={result.isCorrect ? "success" : "destructive"}>
                            {result.isCorrect ? "Correct" : "Incorrect"}
                          </Badge>
                        </div>
                      ))}
                    </div>
                    <Button onClick={() => setQuizResults(null)} variant="ghost">
                      Back to Quiz List
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <Card className={`${isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white"} shadow-lg`}>
                  <CardHeader>
                    <CardTitle className={isDarkMode ? "text-white" : "text-gray-900"}>{currentQuiz.title}</CardTitle>
                    <CardDescription className={isDarkMode ? "text-gray-400" : "text-gray-600"}>
                      {currentQuiz.subject} - {currentQuiz.difficulty}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className={isDarkMode ? "text-gray-300" : "text-gray-700"}>
                      Time Limit: {currentQuiz.timeLimit} minutes
                    </p>
                    <div className="space-y-3">
                      {currentQuiz.questions.map((question, index) => (
                        <div key={question.id} className="space-y-2">
                          <p className={isDarkMode ? "text-white" : "text-gray-900"}>
                            {index + 1}. {question.question}
                          </p>
                          <RadioGroup
                            defaultValue={quizAnswers[index] !== -1 ? quizAnswers[index].toString() : undefined}
                            onValueChange={(value) => handleQuizAnswer(index, Number.parseInt(value))}
                          >
                            {question.options.map((option, optionIndex) => (
                              <div key={optionIndex} className="flex items-center space-x-2">
                                <RadioGroupItem
                                  value={optionIndex.toString()}
                                  id={`question-${index}-option-${optionIndex}`}
                                />
                                <Label
                                  htmlFor={`question-${index}-option-${optionIndex}`}
                                  className={isDarkMode ? "text-gray-300" : "text-gray-700"}
                                >
                                  {option}
                                </Label>
                              </div>
                            ))}
                          </RadioGroup>
                        </div>
                      ))}
                    </div>
                    <div className="flex justify-between">
                      <Button onClick={handleSubmitQuiz} className="bg-blue-600 hover:bg-blue-700 text-white">
                        Submit Quiz
                      </Button>
                      <Button onClick={() => setCurrentQuiz(null)} variant="ghost">
                        Cancel
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {quizzes.map((quiz) => (
                  <Card
                    key={quiz.id}
                    className={`${isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white"} shadow-md`}
                  >
                    <CardHeader>
                      <CardTitle className={isDarkMode ? "text-white" : "text-gray-900"}>{quiz.title}</CardTitle>
                      <CardDescription className={isDarkMode ? "text-gray-400" : "text-gray-600"}>
                        {quiz.subject} - {quiz.difficulty}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-green-500" />
                        <span className={isDarkMode ? "text-gray-300" : "text-gray-700"}>
                          Time Limit: {quiz.timeLimit} minutes
                        </span>
                      </div>
                      <Button variant="outline" className="w-full bg-transparent" onClick={() => handleStartQuiz(quiz)}>
                        Start Quiz
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Community Tab */}
          <TabsContent value="community" className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 items-start justify-between">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search discussions..."
                    className={`pl-10 ${isDarkMode ? "bg-gray-800 border-gray-700 text-white" : ""}`}
                  />
                </div>
              </div>
              <Button
                onClick={() => setShowNewDiscussion(true)}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
              >
                <Plus className="h-4 w-4 mr-2" />
                Start Discussion
              </Button>
            </div>

            {/* New Discussion Modal */}
            {showNewDiscussion && (
              <Card className={`${isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white"} shadow-xl`}>
                <CardHeader>
                  <CardTitle className={isDarkMode ? "text-white" : "text-gray-900"}>Start a New Discussion</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label className={isDarkMode ? "text-gray-200" : "text-gray-700"}>Title</Label>
                    <Input
                      value={newDiscussion.title}
                      onChange={(e) => setNewDiscussion({ ...newDiscussion, title: e.target.value })}
                      placeholder="Enter discussion title"
                      className={isDarkMode ? "bg-gray-700 border-gray-600 text-white" : ""}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className={isDarkMode ? "text-gray-200" : "text-gray-700"}>Content</Label>
                    <Textarea
                      value={newDiscussion.content}
                      onChange={(e) => setNewDiscussion({ ...newDiscussion, content: e.target.value })}
                      placeholder="Enter discussion content"
                      className={isDarkMode ? "bg-gray-700 border-gray-600 text-white" : ""}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className={isDarkMode ? "text-gray-200" : "text-gray-700"}>Tags (comma separated)</Label>
                    <Input
                      value={newDiscussion.tags}
                      onChange={(e) => setNewDiscussion({ ...newDiscussion, tags: e.target.value })}
                      placeholder="Enter tags"
                      className={isDarkMode ? "bg-gray-700 border-gray-600 text-white" : ""}
                    />
                  </div>
                  <div className="flex justify-end space-x-2">
                    <Button variant="ghost" onClick={() => setShowNewDiscussion(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleCreateDiscussion} className="bg-blue-600 hover:bg-blue-700 text-white">
                      Create Discussion
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {forumPosts.length === 0 ? (
              <Card className={`${isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white"} shadow-md`}>
                <CardContent className="py-8 text-center">
                  <p className={isDarkMode ? "text-gray-300" : "text-gray-500"}>
                    No discussions found. Start a new discussion!
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {forumPosts.map((post) => (
                  <Card
                    key={post.id}
                    className={`${isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white"} shadow-md`}
                  >
                    <CardHeader>
                      <CardTitle className={isDarkMode ? "text-white" : "text-gray-900"}>{post.title}</CardTitle>
                      <CardDescription className={isDarkMode ? "text-gray-400" : "text-gray-600"}>
                        By {post.author} - {post.timestamp}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <p className={isDarkMode ? "text-gray-300" : "text-gray-700"}>{post.content}</p>
                      <div className="flex items-center space-x-3">
                        <MessageCircle className="h-4 w-4 text-blue-500" />
                        <span className={isDarkMode ? "text-gray-300" : "text-gray-700"}>{post.replies} Replies</span>
                        <ThumbsUp className="h-4 w-4 text-green-500" />
                        <span className={isDarkMode ? "text-gray-300" : "text-gray-700"}>{post.votes} Votes</span>
                      </div>
                      <div className="flex space-x-2">
                        {post.tags.map((tag) => (
                          <Badge key={tag} variant="secondary">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <Button variant="outline" className="w-full bg-transparent">
                        Join Discussion
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Career Tab */}
          <TabsContent value="career" className="space-y-6">
            {selectedCareerResource ? (
              <Card className={`${isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white"} shadow-lg`}>
                <CardHeader>
                  <CardTitle className={isDarkMode ? "text-white" : "text-gray-900"}>
                    {selectedCareerResource.title}
                  </CardTitle>
                  <CardDescription className={isDarkMode ? "text-gray-400" : "text-gray-600"}>
                    {selectedCareerResource.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Briefcase className="h-4 w-4 text-blue-500" />
                    <span className={isDarkMode ? "text-gray-300" : "text-gray-700"}>
                      Category: {selectedCareerResource.category}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <h3 className={isDarkMode ? "text-white font-semibold" : "text-gray-900 font-semibold"}>
                      Responsibilities:
                    </h3>
                    <ul className="list-disc pl-5 space-y-1">
                      {selectedCareerResource.content.map((item, index) => (
                        <li key={index} className={isDarkMode ? "text-gray-300" : "text-gray-700"}>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Button variant="outline" className="w-full bg-transparent">
                    Apply Now
                  </Button>
                  <Button onClick={() => setSelectedCareerResource(null)} variant="ghost">
                    Back to Resources
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {careerResources.map((resource) => (
                  <Card
                    key={resource.id}
                    className={`${isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white"} shadow-md`}
                  >
                    <CardHeader>
                      <CardTitle className={isDarkMode ? "text-white" : "text-gray-900"}>{resource.title}</CardTitle>
                      <CardDescription className={isDarkMode ? "text-gray-400" : "text-gray-600"}>
                        {resource.description.substring(0, 80)}...
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <Briefcase className="h-4 w-4 text-blue-500" />
                        <span className={isDarkMode ? "text-gray-300" : "text-gray-700"}>{resource.category}</span>
                      </div>
                      <Button
                        variant="outline"
                        className="w-full bg-transparent"
                        onClick={() => setSelectedCareerResource(resource)}
                      >
                        View Resource
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* AI Tutor Tab */}
          <TabsContent value="ai" className="space-y-6">
            <Card className={`${isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white"} shadow-lg`}>
              <CardHeader>
                <CardTitle className={isDarkMode ? "text-white" : "text-gray-900"}>AI Tutor</CardTitle>
                <CardDescription className={isDarkMode ? "text-gray-400" : "text-gray-600"}>
                  Get instant help with your studies.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  {aiMessages.map((message, index) => (
                    <div
                      key={index}
                      className={`p-3 rounded-md ${
                        message.role === "user"
                          ? isDarkMode
                            ? "bg-blue-700 text-white"
                            : "bg-blue-100 text-gray-800"
                          : isDarkMode
                            ? "bg-gray-700 text-gray-300"
                            : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {message.content}
                    </div>
                  ))}
                  {isAiLoading && <div className="p-3 rounded-md bg-gray-700 text-gray-300">Thinking...</div>}
                </div>
                <div className="flex items-center space-x-2">
                  <Input
                    placeholder="Ask me anything..."
                    value={aiInput}
                    onChange={(e) => setAiInput(e.target.value)}
                    className={isDarkMode ? "bg-gray-700 border-gray-600 text-white" : ""}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        handleSendMessage()
                      }
                    }}
                  />
                  <Button onClick={handleSendMessage} className="bg-blue-600 hover:bg-blue-700 text-white">
                    <Send className="h-4 w-4 mr-2" />
                    Send
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
