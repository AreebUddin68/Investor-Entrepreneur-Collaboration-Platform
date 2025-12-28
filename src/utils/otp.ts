import crypto from "crypto"
import { getDB } from "../config/database.js"
import { ObjectId } from "mongodb"

export async function generateOTP(userId: string): Promise<string> {
  const otp = crypto.randomInt(100000, 999999).toString()
  const db = getDB()

  // Store OTP with expiry (10 minutes)
  await db.collection("otps").insertOne({
    userId: new ObjectId(userId),
    otp,
    expiresAt: new Date(Date.now() + 10 * 60 * 1000),
    createdAt: new Date(),
  })

  return otp
}

export async function verifyOTP(userId: string, otp: string): Promise<boolean> {
  const db = getDB()
  const record = await db.collection("otps").findOne({
    userId: new ObjectId(userId),
    otp,
    expiresAt: { $gt: new Date() },
  })

  if (record) {
    // Delete OTP after verification
    await db.collection("otps").deleteOne({ _id: record._id })
    return true
  }

  return false
}

export async function generateSecureToken(): Promise<string> {
  return crypto.randomBytes(32).toString("hex")
}
