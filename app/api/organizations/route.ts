import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { OrganizationModel } from "@/models/Organization";

export async function GET() {
  try {
    await connectToDatabase();
    const orgs = await OrganizationModel.find().sort({ createdAt: -1 });
    return NextResponse.json(orgs);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectToDatabase();
    const body = await request.json();

    const newOrg = await OrganizationModel.create({
      id: body.id || `org_${Math.random().toString(16).slice(2, 8)}`,
      name: body.name,
      sector: body.sector,
      location: body.location,
      status: body.status || "Pending",
      joined: body.joined || new Date().toISOString().slice(0, 10),
      contributions: body.contributions || 0,
    });

    return NextResponse.json(newOrg, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

