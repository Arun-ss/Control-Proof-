import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { IndicatorModel } from "@/models/Indicator";

export async function GET() {
  try {
    await connectToDatabase();
    const indicators = await IndicatorModel.find().sort({ lastSeen: -1 });
    return NextResponse.json(indicators);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectToDatabase();
    const body = await request.json();

    const newIndicator = await IndicatorModel.create({
      id: body.id || `ind_${Math.random().toString(16).slice(2, 8)}`,
      blindId: body.blindId,
      indicatorType: body.indicatorType,
      threatCategory: body.threatCategory,
      confidence: body.confidence || 80,
      firstSeen: body.firstSeen || new Date().toISOString().slice(0, 10),
      lastSeen: body.lastSeen || new Date().toISOString().slice(0, 10),
      status: body.status || "Under Review",
      privacy: body.privacy || "Protected",
      campaignId: body.campaignId,
    });

    return NextResponse.json(newIndicator, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

