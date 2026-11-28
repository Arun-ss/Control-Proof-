import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { CampaignModel } from "@/models/Campaign";

export async function GET() {
  try {
    await connectToDatabase();
    const campaigns = await CampaignModel.find().sort({ lastObserved: -1 });
    return NextResponse.json(campaigns);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectToDatabase();
    const body = await request.json();

    const newCampaign = await CampaignModel.create({
      id: body.id || `CMP-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`,
      threatType: body.threatType,
      firstObserved: body.firstObserved || new Date().toISOString().slice(0, 10),
      lastObserved: body.lastObserved || new Date().toISOString().slice(0, 10),
      corroboration: body.corroboration || 1,
      indicatorCount: body.indicatorCount || 1,
      status: body.status || "Active",
      sectors: body.sectors || ["Technology"],
    });

    return NextResponse.json(newCampaign, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

