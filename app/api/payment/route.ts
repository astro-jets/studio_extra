// pages/api/purchase.ts

import type { NextApiRequest, NextApiResponse } from "next";
import { getServerSession } from "next-auth/next";
import { authOptions } from "./auth/[...nextauth]"; // Adjust path as needed
import connectDB from "@/lib/mongo";
import Ticket from "@/models/Ticket";
import Purchase from "@/models/Purchase";
import { z } from "zod";

// Zod schema to validate request body
const purchaseSchema = z.object({
  ticketId: z.string(),
  quantity: z.number().min(1).max(10),
});

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "POST")
    return res.status(405).json({ message: "Method not allowed" });

  const session = await getServerSession(req, res, authOptions);
  if (!session || !session.user)
    return res.status(401).json({ message: "Unauthorized" });

  const parsed = purchaseSchema.safeParse(req.body);
  if (!parsed.success)
    return res
      .status(400)
      .json({ message: "Invalid data", errors: parsed.error.errors });

  const { ticketId, quantity } = parsed.data;

  try {
    await connectDB();

    const ticket = await Ticket.findById(ticketId);
    if (!ticket || !ticket.available)
      return res
        .status(404)
        .json({ message: "Ticket not found or unavailable" });

    const totalCost = ticket.price * quantity;

    // 🔐 Mock payment validation (you'd integrate Stripe/PayPal here)
    const paymentSuccessful = true; // Replace with actual check
    if (!paymentSuccessful)
      return res.status(402).json({ message: "Payment failed" });

    // Create a purchase record
    const purchase = new Purchase({
      userId: session.user.id,
      ticketId,
      quantity,
      totalCost,
      purchasedAt: new Date(),
    });

    await purchase.save();

    return res
      .status(200)
      .json({ message: "Purchase successful", purchaseId: purchase._id });
  } catch (err) {
    console.error("Purchase error:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
}
