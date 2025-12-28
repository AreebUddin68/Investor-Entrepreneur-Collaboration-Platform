import express, { type Router } from "express"
import { ObjectId } from "mongodb"
import Stripe from "stripe"
import { getDB } from "../config/database.js"
import { authenticate, type AuthRequest } from "../middleware/auth.js"

const router: Router = express.Router()
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "")

// Deposit funds
router.post("/deposit", authenticate, async (req: AuthRequest, res) => {
  try {
    const { amount, paymentMethodId } = req.body
    const db = getDB()

    // Create payment intent with Stripe
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100),
      currency: "usd",
      payment_method: paymentMethodId,
      confirm: true,
    })

    if (paymentIntent.status === "succeeded") {
      const result = await db.collection("transactions").insertOne({
        userId: new ObjectId(req.userId),
        type: "deposit",
        amount,
        status: "completed",
        stripeTransactionId: paymentIntent.id,
        createdAt: new Date(),
      })

      // Update user balance
      await db.collection("users").updateOne({ _id: new ObjectId(req.userId) }, { $inc: { balance: amount } })

      res.status(201).json({ transactionId: result.insertedId, message: "Deposit successful" })
    } else {
      res.status(400).json({ message: "Payment failed" })
    }
  } catch (error) {
    res.status(500).json({ message: "Deposit failed", error })
  }
})

// Withdraw funds
router.post("/withdraw", authenticate, async (req: AuthRequest, res) => {
  try {
    const { amount, bankAccountToken } = req.body
    const db = getDB()

    // Check user balance
    const user = await db.collection("users").findOne({ _id: new ObjectId(req.userId) })
    if (!user || user.balance < amount) {
      return res.status(400).json({ message: "Insufficient balance" })
    }

    // Create payout with Stripe
    const payout = await stripe.payouts.create({
      amount: Math.round(amount * 100),
      currency: "usd",
      destination: bankAccountToken,
    })

    const result = await db.collection("transactions").insertOne({
      userId: new ObjectId(req.userId),
      type: "withdrawal",
      amount,
      status: "pending",
      stripePayoutId: payout.id,
      createdAt: new Date(),
    })

    // Update user balance
    await db.collection("users").updateOne({ _id: new ObjectId(req.userId) }, { $inc: { balance: -amount } })

    res.status(201).json({ transactionId: result.insertedId, message: "Withdrawal initiated" })
  } catch (error) {
    res.status(500).json({ message: "Withdrawal failed", error })
  }
})

// Transfer funds
router.post("/transfer", authenticate, async (req: AuthRequest, res) => {
  try {
    const { recipientId, amount, description } = req.body
    const db = getDB()

    // Check sender balance
    const sender = await db.collection("users").findOne({ _id: new ObjectId(req.userId) })
    if (!sender || sender.balance < amount) {
      return res.status(400).json({ message: "Insufficient balance" })
    }

    // Create transfer transaction
    const result = await db.collection("transactions").insertOne({
      senderId: new ObjectId(req.userId),
      recipientId: new ObjectId(recipientId),
      type: "transfer",
      amount,
      description,
      status: "completed",
      createdAt: new Date(),
    })

    // Update balances
    await db.collection("users").updateOne({ _id: new ObjectId(req.userId) }, { $inc: { balance: -amount } })

    await db.collection("users").updateOne({ _id: new ObjectId(recipientId) }, { $inc: { balance: amount } })

    res.status(201).json({ transactionId: result.insertedId, message: "Transfer successful" })
  } catch (error) {
    res.status(500).json({ message: "Transfer failed", error })
  }
})

// Get transaction history
router.get("/history", authenticate, async (req: AuthRequest, res) => {
  try {
    const db = getDB()
    const transactions = await db
      .collection("transactions")
      .find({
        $or: [
          { userId: new ObjectId(req.userId) },
          { senderId: new ObjectId(req.userId) },
          { recipientId: new ObjectId(req.userId) },
        ],
      })
      .sort({ createdAt: -1 })
      .toArray()

    res.json(transactions)
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch transactions", error })
  }
})

export default router
