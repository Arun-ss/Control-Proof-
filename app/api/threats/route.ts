import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { ThreatModel } from "@/models/Threat";

export async function GET(request: NextRequest) {
  try {
    await connectToDatabase();
    const { searchParams } = new URL(request.url);
    const severity = searchParams.get("severity");
    const query = searchParams.get("q");

    const filter: any = {};
    if (severity && severity !== "All") {
      filter.severity = severity;
    }
    if (query) {
      filter.blindId = { $regex: query, $options: "i" };
    }

    const threats = await ThreatModel.find(filter).sort({ createdAt: -1 });
    return NextResponse.json(threats);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectToDatabase();
    const body = await request.json();

    const newThreat = await ThreatModel.create({
      id: body.id || `thr_${Math.random().toString(16).slice(2, 8)}`,
      blindId: body.blindId,
      indicatorType: body.indicatorType || "Domain",
      threatType: body.threatType,
      severity: body.severity,
      status: body.status || "Under Review",
      firstSeen: body.firstSeen || new Date().toISOString().slice(0, 10),
      lastSeen: body.lastSeen || new Date().toISOString().slice(0, 10),
      corroboration: body.corroboration || 1,
      campaignId: body.campaignId,
    });

    return NextResponse.json(newThreat, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

