import express, { type Router } from "express"
import { ObjectId } from "mongodb"
import { getDB } from "../config/database.js"
import { authenticate, type AuthRequest } from "../middleware/auth.js"

const router: Router = express.Router()

// Get user profile
router.get("/:userId", authenticate, async (req: AuthRequest, res) => {
  try {
    const db = getDB()
    const user = await db.collection("users").findOne({ _id: new ObjectId(req.params.userId) })

    if (!user) {
      return res.status(404).json({ message: "User not found" })
    }

    const { password, ...userWithoutPassword } = user
    res.json(userWithoutPassword)
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch user", error })
  }
})

// Update profile
router.put("/:userId", authenticate, async (req: AuthRequest, res) => {
  try {
    const db = getDB()
    const { bio, portfolio, preferences } = req.body

    const result = await db.collection("users").updateOne(
      { _id: new ObjectId(req.params.userId) },
      {
        $set: {
          bio,
          portfolio,
          preferences,
          updatedAt: new Date(),
        },
      },
    )

    if (result.matchedCount === 0) {
      return res.status(404).json({ message: "User not found" })
    }

    res.json({ message: "Profile updated successfully" })
  } catch (error) {
    res.status(500).json({ message: "Failed to update profile", error })
  }
})

export default router
