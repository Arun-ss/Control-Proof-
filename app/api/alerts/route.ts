import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { AlertModel } from "@/models/Alert";

export async function GET() {
  try {
    await connectToDatabase();
    const alerts = await AlertModel.find().sort({ timestamp: -1 });
    return NextResponse.json(alerts);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectToDatabase();
    const body = await request.json();

    const newAlert = await AlertModel.create({
      id: body.id || `alt_${Math.random().toString(16).slice(2, 8)}`,
      title: body.title,
      description: body.description,
      severity: body.severity,
      status: body.status || "Unread",
      timestamp: body.timestamp || new Date().toISOString(),
      campaignId: body.campaignId,
    });

    return NextResponse.json(newAlert, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

