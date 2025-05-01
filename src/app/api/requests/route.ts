import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/utils/db";
import { BloodRequest } from "@/models/BloodRequest";
import jwt from "jsonwebtoken";

export async function POST(req: NextRequest) {
  try {
    // تحقق من التوكن
    const authHeader = req.headers.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const token = authHeader.split(" ")[1];
    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is not defined in environment variables");
    }

    const decoded: any = jwt.verify(token, process.env.JWT_SECRET);
    console.log("User creating request:", decoded.email);

    const body = await req.json();
    const {
      patientName,
      bloodType,
      units,
      neededDate,
      location,
      notes,
    } = body;

    await connectDB();

    const newRequest = new BloodRequest({
      patientName,
      bloodType,
      units,
      neededDate,
      location,
      notes,
      requestedBy: decoded.email, // تم ربط الطلب بصاحب التوكن
    });

    await newRequest.save();

    return NextResponse.json({ message: "Request created", request: newRequest });
  } catch (error: any) {
    console.error("Error creating request:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
