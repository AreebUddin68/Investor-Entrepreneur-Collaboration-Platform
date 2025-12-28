import express, { type Router } from "express"
import multer from "multer"
import { ObjectId } from "mongodb"
import { getDB } from "../config/database.js"
import { authenticate, type AuthRequest } from "../middleware/auth.js"

const router: Router = express.Router()
const upload = multer({ storage: multer.memoryStorage() })

// Upload document
router.post("/", authenticate, upload.single("file"), async (req: AuthRequest, res) => {
  try {
    const db = getDB()
    const { title, description } = req.body

    if (!req.file) {
      return res.status(400).json({ message: "No file provided" })
    }

    const result = await db.collection("documents").insertOne({
      title,
      description,
      owner: new ObjectId(req.userId),
      fileName: req.file.originalname,
      fileData: req.file.buffer,
      status: "draft",
      versions: [{ version: 1, createdAt: new Date() }],
      signatures: [],
      createdAt: new Date(),
    })

    res.status(201).json({ documentId: result.insertedId, message: "Document uploaded" })
  } catch (error) {
    res.status(500).json({ message: "Failed to upload document", error })
  }
})

// Get documents
router.get("/", authenticate, async (req: AuthRequest, res) => {
  try {
    const db = getDB()
    const documents = await db
      .collection("documents")
      .find({ owner: new ObjectId(req.userId) })
      .project({ fileData: 0 })
      .toArray()

    res.json(documents)
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch documents", error })
  }
})

// Get document by ID
router.get("/:docId", authenticate, async (req: AuthRequest, res) => {
  try {
    const db = getDB()
    const document = await db.collection("documents").findOne({ _id: new ObjectId(req.params.docId) })

    if (!document) {
      return res.status(404).json({ message: "Document not found" })
    }

    res.json(document)
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch document", error })
  }
})

// Update document status
router.put("/:docId/status", authenticate, async (req: AuthRequest, res) => {
  try {
    const db = getDB()
    const { status } = req.body

    const result = await db
      .collection("documents")
      .updateOne({ _id: new ObjectId(req.params.docId) }, { $set: { status, updatedAt: new Date() } })

    if (result.matchedCount === 0) {
      return res.status(404).json({ message: "Document not found" })
    }

    res.json({ message: "Document status updated" })
  } catch (error) {
    res.status(500).json({ message: "Failed to update document", error })
  }
})

// Add signature
router.post("/:docId/sign", authenticate, async (req: AuthRequest, res) => {
  try {
    const db = getDB()
    const { signatureData } = req.body

    const result = await db.collection("documents").updateOne(
      { _id: new ObjectId(req.params.docId) },
      {
        $push: {
          signatures: {
            userId: new ObjectId(req.userId),
            signatureData,
            signedAt: new Date(),
          },
        },
      },
    )

    if (result.matchedCount === 0) {
      return res.status(404).json({ message: "Document not found" })
    }

    res.json({ message: "Document signed" })
  } catch (error) {
    res.status(500).json({ message: "Failed to sign document", error })
  }
})

export default router
