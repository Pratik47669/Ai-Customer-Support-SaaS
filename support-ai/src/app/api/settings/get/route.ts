import Settings from "@/model/settings.model";
import connectDB from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {

    const { ownerId } = await req.json();

    if (!ownerId) {
      return NextResponse.json(
        { message: "ownerId is required" },
        { status: 400 }
      );
    }

    await connectDB();

    const setting = await Settings.findOne({ ownerId });

    return NextResponse.json(setting);

  } catch (error) {

    console.log("GET SETTINGS ERROR:", error);

    return NextResponse.json(
      { message: "settings api failed", error },
      { status: 500 }
    );
  }
}