import { type NextRequest, NextResponse } from "next/server"
import { generateText } from "ai"
import { google } from "@ai-sdk/google"

export async function POST(request: NextRequest) {
  let message = ""

  try {
    console.log("[v0] API route called")
    const googleApiKey = "AIzaSyBJZG4nfDu1g3KxjdXrgjqnVWepNLAe8-Y"   // ✅ fixed lowercase
    console.log("[v0] Google API Key exists:", !!googleApiKey)

    const requestBody = await request.json()
    message = requestBody.message

    console.log("[v0] Received message:", message?.substring(0, 50) + "...")

    if (!message) {
      console.log("[v0] No message provided")
      return NextResponse.json({ error: "Message is required" }, { status: 400 })
    }

    if (!googleApiKey) {
      console.log("[v0] No Google API key, using fallback")
      const fallbackResponse = await generateEducationalFallback(message)
      return NextResponse.json({
        message: fallbackResponse,
        timestamp: new Date().toISOString(),
      })
    }

    console.log("[v0] Making Google Gemini API call...")

    // ✅ Correct usage of google() with model + apiKey
    const model = google("models/gemini-1.5-flash", {
      apiKey: googleApiKey,
    })

    const { text } = await generateText({
      model,
      system: `You are an expert AI tutor for a student learning platform called StudyHub. You help students with:
      
      - Programming languages (C, C++, Java, Python, JavaScript, etc.)
      - Computer Science concepts (Data Structures, Algorithms, Databases)
      - Engineering subjects (Electronics, Mechanical, Civil, etc.)
      - Mathematics and Statistics
      - Career guidance and interview preparation
      - Study tips and learning strategies
      
      Provide clear, educational responses with code examples when relevant. Keep responses concise but comprehensive. Use formatting like bullet points and code blocks to make information easy to understand.`,
      prompt: message,
      maxTokens: 1000,
      temperature: 0.7,
    })

    console.log("[v0] Google Gemini API call successful")
    console.log("[v0] Response received:", text?.substring(0, 100) + "...")

    return NextResponse.json({
      message: text || "I'm sorry, I couldn't generate a response. Please try again.",
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error("[v0] API route error:", error)
    if (error instanceof Error) {
      console.error("[v0] Error message:", error.message)
      console.error("[v0] Error stack:", error.stack)
    }

    try {
      const fallbackMessage = message || "general help"
      const fallbackResponse = await generateEducationalFallback(fallbackMessage)

      return NextResponse.json({
        message: fallbackResponse,
        timestamp: new Date().toISOString(),
        fallback: true,
      })
    } catch (fallbackError) {
      console.error("[v0] Fallback error:", fallbackError)
      return NextResponse.json({
        message: "I'm experiencing technical difficulties. Please try again later.",
        timestamp: new Date().toISOString(),
        error: true,
      })
    }
  }
}

async function generateEducationalFallback(message: string): Promise<string> {
  const lowerMessage = message.toLowerCase()

  if (lowerMessage.includes("programming") || lowerMessage.includes("code")) {
    return `I'd be happy to help with programming! Here are some key concepts:

**Popular Programming Languages:**
• **Python**: Great for beginners, data science, web development
• **Java**: Object-oriented, enterprise applications, Android development
• **JavaScript**: Web development, both frontend and backend
• **C/C++**: System programming, performance-critical applications

**Fundamental Concepts:**
• Variables and data types
• Control structures (if/else, loops)
• Functions and methods
• Object-oriented programming
• Data structures and algorithms

What specific programming topic would you like to explore?`
  }

  if (lowerMessage.includes("algorithm") || lowerMessage.includes("data structure")) {
    return `Data Structures & Algorithms are fundamental to computer science:

**Essential Data Structures:**
• Arrays and Lists
• Stacks and Queues
• Trees and Graphs
• Hash Tables
• Heaps

**Important Algorithms:**
• Sorting (QuickSort, MergeSort)
• Searching (Binary Search)
• Graph traversal (BFS, DFS)
• Dynamic Programming
• Greedy Algorithms

**Time Complexity:**
• O(1) - Constant time
• O(log n) - Logarithmic
• O(n) - Linear
• O(n²) - Quadratic

Which topic would you like me to explain in detail?`
  }

  if (lowerMessage.includes("career") || lowerMessage.includes("interview")) {
    return `Here's some career guidance for tech professionals:

**Interview Preparation:**
• Practice coding problems on LeetCode, HackerRank
• Review system design concepts
• Prepare behavioral questions (STAR method)
• Mock interviews with peers

**Skill Development:**
• Build projects to showcase your abilities
• Contribute to open source projects
• Stay updated with industry trends
• Network with professionals in your field

**Resume Tips:**
• Highlight relevant projects and achievements
• Use action verbs and quantify results
• Keep it concise (1-2 pages)
• Tailor for each application

What specific career aspect would you like to discuss?`
  }

  return `I'm here to help with your studies! I can assist with:

• Programming languages and concepts
• Data structures and algorithms
• Mathematics and engineering subjects
• Career guidance and interview prep
• Study strategies and tips

Please ask me a specific question about any of these topics!`
}
