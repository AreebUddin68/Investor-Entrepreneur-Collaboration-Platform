import express, { type Router } from "express"
import { ObjectId } from "mongodb"
import { getDB } from "../config/database.js"
import { authenticate, type AuthRequest } from "../middleware/auth.js"

const router: Router = express.Router()

// Schedule meeting
router.post("/", authenticate, async (req: AuthRequest, res) => {
  try {
    const { title, description, startTime, endTime, participants } = req.body
    const db = getDB()

    // Check for conflicting meetings
    const existingMeeting = await db.collection("meetings").findOne({
      participants: { $in: participants },
      $or: [
        { startTime: { $lt: new Date(endTime), $gte: new Date(startTime) } },
        { endTime: { $gt: new Date(startTime), $lte: new Date(endTime) } },
      ],
    })

    if (existingMeeting) {
      return res.status(400).json({ message: "Scheduling conflict detected" })
    }

    const result = await db.collection("meetings").insertOne({
      title,
      description,
      startTime: new Date(startTime),
      endTime: new Date(endTime),
      participants,
      createdBy: new ObjectId(req.userId),
      status: "scheduled",
      createdAt: new Date(),
    })

    res.status(201).json({ meetingId: result.insertedId, message: "Meeting scheduled" })
  } catch (error) {
    res.status(500).json({ message: "Failed to schedule meeting", error })
  }
})

// Get meetings
router.get("/", authenticate, async (req: AuthRequest, res) => {
  try {
    const db = getDB()
    const meetings = await db
      .collection("meetings")
      .find({ participants: new ObjectId(req.userId) })
      .toArray()

    res.json(meetings)
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch meetings", error })
  }
})

// Update meeting
router.put("/:meetingId", authenticate, async (req: AuthRequest, res) => {
  try {
    const db = getDB()
    const { title, description, startTime, endTime, status } = req.body

    const result = await db.collection("meetings").updateOne(
      { _id: new ObjectId(req.params.meetingId) },
      {
        $set: {
          title,
          description,
          startTime: new Date(startTime),
          endTime: new Date(endTime),
          status,
          updatedAt: new Date(),
        },
      },
    )

    if (result.matchedCount === 0) {
      return res.status(404).json({ message: "Meeting not found" })
    }

    res.json({ message: "Meeting updated" })
  } catch (error) {
    res.status(500).json({ message: "Failed to update meeting", error })
  }
})

// Cancel meeting
router.delete("/:meetingId", authenticate, async (req: AuthRequest, res) => {
  try {
    const db = getDB()
    const result = await db.collection("meetings").deleteOne({ _id: new ObjectId(req.params.meetingId) })

    if (result.deletedCount === 0) {
      return res.status(404).json({ message: "Meeting not found" })
    }

    res.json({ message: "Meeting cancelled" })
  } catch (error) {
    res.status(500).json({ message: "Failed to cancel meeting", error })
  }
})

export default router
