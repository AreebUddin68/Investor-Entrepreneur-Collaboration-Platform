import { MongoClient, type Db } from "mongodb"

let db: Db

export async function connectDB() {
  try {
    const mongoUri = process.env.MONGODB_URI || "mongodb://localhost:27017/nexus"
    const client = new MongoClient(mongoUri)
    await client.connect()
    db = client.db()
    console.log("Connected to MongoDB")
    await initializeCollections()
  } catch (error) {
    console.error("MongoDB connection error:", error)
    process.exit(1)
  }
}

export function getDB() {
  return db
}

async function initializeCollections() {
  const collections = await db.listCollections().toArray()
  const collectionNames = collections.map((c) => c.name)

  if (!collectionNames.includes("users")) {
    await db.createCollection("users")
    await db.collection("users").createIndex({ email: 1 }, { unique: true })
  }

  if (!collectionNames.includes("meetings")) {
    await db.createCollection("meetings")
    await db.collection("meetings").createIndex({ participants: 1 })
  }

  if (!collectionNames.includes("documents")) {
    await db.createCollection("documents")
  }

  if (!collectionNames.includes("transactions")) {
    await db.createCollection("transactions")
  }

  if (!collectionNames.includes("videoRooms")) {
    await db.createCollection("videoRooms")
  }
}
