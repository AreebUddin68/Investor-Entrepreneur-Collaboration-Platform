import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import { createServer } from "http"
import { Server } from "socket.io"
import authRoutes from "./routes/auth.js"
import meetingRoutes from "./routes/meetings.js"
import documentRoutes from "./routes/documents.js"
import paymentRoutes from "./routes/payments.js"
import userRoutes from "./routes/users.js"
import { connectDB } from "./config/database.js"
import { errorHandler } from "./middleware/errorHandler.js"
import { setupSwagger } from "./config/swagger.js"
import { apiLimiter, loginLimiter, registerLimiter, paymentLimiter } from "./middleware/rateLimiter.js"

dotenv.config()

const app = express()
const httpServer = createServer(app)
const io = new Server(httpServer, {
  cors: {
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    methods: ["GET", "POST"],
  },
})

// Middleware
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Apply security middleware
setupSecurityMiddleware(app)

// Apply rate limiting
app.use("/api/auth/login", loginLimiter)
app.use("/api/auth/register", registerLimiter)
app.use("/api/payments", paymentLimiter)
app.use("/api/", apiLimiter)

// Database connection
connectDB()

// Routes
app.use("/api/auth", authRoutes)
app.use("/api/users", userRoutes)
app.use("/api/meetings", meetingRoutes)
app.use("/api/documents", documentRoutes)
app.use("/api/payments", paymentRoutes)

// Setup Swagger
setupSwagger(app)

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date() })
})

// Socket.IO for video calling
io.on("connection", (socket) => {
  console.log("User connected:", socket.id)

  socket.on("join-room", (roomId) => {
    socket.join(roomId)
    socket.broadcast.to(roomId).emit("user-joined", socket.id)
  })

  socket.on("offer", (data) => {
    socket.broadcast.to(data.roomId).emit("offer", { from: socket.id, offer: data.offer })
  })

  socket.on("answer", (data) => {
    socket.broadcast.to(data.roomId).emit("answer", { from: socket.id, answer: data.answer })
  })

  socket.on("ice-candidate", (data) => {
    socket.broadcast.to(data.roomId).emit("ice-candidate", { from: socket.id, candidate: data.candidate })
  })

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id)
  })
})

// Error handling
app.use(errorHandler)

const PORT = process.env.PORT || 5000
httpServer.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
