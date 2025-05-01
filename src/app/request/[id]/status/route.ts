import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/utils/db";
import { BloodRequest } from "@/models/BloodRequest";
import jwt from "jsonwebtoken";

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const authHeader = req.headers.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const token = authHeader.split(" ")[1];

    let decoded: any;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET!);
    } catch (err) {
      return NextResponse.json({ message: "Invalid token" }, { status: 401 });
    }

    if (decoded.role !== "Donor") {
      return NextResponse.json({ message: "Only donors can update status" }, { status: 403 });
    }

    await connectDB();

    const body = await req.json();
    const { status } = body;

    // ✅ هنا نسمح بـ "fulfilled" لأن الواجهة تستخدمه
    if (!["pending", "fulfilled", "donated", "received"].includes(status)) {
      return NextResponse.json({ message: "Invalid status" }, { status: 400 });
    }

    const existing = await BloodRequest.findById(params.id);
    if (!existing) {
      return NextResponse.json({ message: "Request not found" }, { status: 404 });
    }

    if (existing.status === "fulfilled") {
      return NextResponse.json({ message: "Request already fulfilled" }, { status: 400 });
    }

    const updated = await BloodRequest.findByIdAndUpdate(
      params.id,
      {
        status,
        donatedBy: decoded.email, // ✅ تسجيل المتبرع
      },
      { new: true }
    );

    return NextResponse.json({ message: "Status updated", request: updated }, { status: 200 });

  } catch (err) {
    console.error("Error updating status:", err);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
