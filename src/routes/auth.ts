import express, { type Router } from "express"
import { body, validationResult } from "express-validator"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import { getDB } from "../config/database.js"
import { ObjectId } from "mongodb"
import authenticate, { type AuthRequest } from "../middleware/authenticate.js"

const router: Router = express.Router()

// Register
router.post(
  "/register",
  body("email").isEmail(),
  body("password").isLength({ min: 6 }),
  body("role").isIn(["investor", "entrepreneur"]),
  async (req, res) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() })
    }

    try {
      const { email, password, role, name } = req.body
      const db = getDB()
      const existingUser = await db.collection("users").findOne({ email })

      if (existingUser) {
        return res.status(400).json({ message: "User already exists" })
      }

      const hashedPassword = await bcrypt.hash(password, 10)
      const result = await db.collection("users").insertOne({
        email,
        password: hashedPassword,
        role,
        name,
        bio: "",
        portfolio: [],
        preferences: {},
        createdAt: new Date(),
        twoFactorVerified: false,
      })

      const token = jwt.sign({ userId: result.insertedId, role }, process.env.JWT_SECRET || "secret", {
        expiresIn: "7d",
      })

      res.status(201).json({ token, userId: result.insertedId, message: "User registered successfully" })
    } catch (error) {
      res.status(500).json({ message: "Registration failed", error })
    }
  },
)

// Login
router.post("/login", body("email").isEmail(), body("password").notEmpty(), async (req, res) => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() })
  }

  try {
    const { email, password } = req.body
    const db = getDB()
    const user = await db.collection("users").findOne({ email })

    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" })
    }

    const isValidPassword = await bcrypt.compare(password, user.password)
    if (!isValidPassword) {
      return res.status(400).json({ message: "Invalid email or password" })
    }

    const token = jwt.sign({ userId: user._id, role: user.role }, process.env.JWT_SECRET || "secret", {
      expiresIn: "7d",
    })

    res.json({ token, userId: user._id, role: user.role })
  } catch (error) {
    res.status(500).json({ message: "Login failed", error })
  }
})

// Verify OTP
router.post("/verify-otp", authenticate, async (req: AuthRequest, res) => {
  try {
    const { otp } = req.body
    const { verifyOTP } = await import("../utils/otp.js")

    const isValid = await verifyOTP(req.userId!, otp)
    if (!isValid) {
      return res.status(400).json({ message: "Invalid or expired OTP" })
    }

    // Mark user as 2FA verified
    const db = getDB()
    await db.collection("users").updateOne({ _id: new ObjectId(req.userId) }, { $set: { twoFactorVerified: true } })

    res.json({ message: "2FA verified successfully" })
  } catch (error) {
    res.status(500).json({ message: "Verification failed", error })
  }
})

// Request OTP
router.post("/request-otp", authenticate, async (req: AuthRequest, res) => {
  try {
    const { generateOTP } = await import("../utils/otp.js")
    const otp = await generateOTP(req.userId!)
    // In production, send OTP via email
    res.json({ message: "OTP sent to email", otp }) // Remove otp in production
  } catch (error) {
    res.status(500).json({ message: "Failed to request OTP", error })
  }
})

export default router
