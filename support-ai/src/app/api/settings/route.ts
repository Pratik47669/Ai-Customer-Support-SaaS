import Settings from "@/model/settings.model";
import connectDB from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {

    const { ownerId, businessName, supportEmail, knowledge } = await req.json();

    if (!ownerId) {
      return NextResponse.json(
        { message: "ownerId is required" },
        { status: 400 }
      );
    }

    await connectDB();

    const settings = await Settings.findOneAndUpdate(
      { ownerId },
      { ownerId, businessName, supportEmail, knowledge },
      { new: true, upsert: true }
    );

    return NextResponse.json(settings);

  } catch (error) {
    console.log("SAVE SETTINGS ERROR:", error);

    return NextResponse.json(
      { message: "settings error", error },
      { status: 500 }
    );
  }
}