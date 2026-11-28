import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { OrganizationModel } from "@/models/Organization";
import { ThreatModel } from "@/models/Threat";
import { AlertModel } from "@/models/Alert";
import { IndicatorModel } from "@/models/Indicator";
import { CampaignModel } from "@/models/Campaign";
import {
  organizations as seedOrganizations,
  threats as seedThreats,
  indicators as seedIndicators,
  campaigns as seedCampaigns,
  alerts as seedAlerts,
} from "@/lib/mock-data";

export async function GET() {
  try {
    await connectToDatabase();

    const orgCount = await OrganizationModel.countDocuments();
    const threatCount = await ThreatModel.countDocuments();
    const alertCount = await AlertModel.countDocuments();
    const indicatorCount = await IndicatorModel.countDocuments();
    const campaignCount = await CampaignModel.countDocuments();

    // If collections are already seeded, just return the counts
    if (orgCount > 0 && threatCount > 0) {
      return NextResponse.json({
        message: "Database already seeded",
        counts: {
          organizations: orgCount,
          threats: threatCount,
          alerts: alertCount,
          indicators: indicatorCount,
          campaigns: campaignCount,
        },
      });
    }

    // Insert seeds
    if (orgCount === 0) await OrganizationModel.insertMany(seedOrganizations);
    if (threatCount === 0) await ThreatModel.insertMany(seedThreats);
    if (alertCount === 0) await AlertModel.insertMany(seedAlerts);
    if (indicatorCount === 0) await IndicatorModel.insertMany(seedIndicators);
    if (campaignCount === 0) await CampaignModel.insertMany(seedCampaigns);

    return NextResponse.json({
      message: "Database seeded successfully into MongoDB Atlas",
      seeded: {
        organizations: seedOrganizations.length,
        threats: seedThreats.length,
        alerts: seedAlerts.length,
        indicators: seedIndicators.length,
        campaigns: seedCampaigns.length,
      },
    });
  } catch (error: any) {
    console.error("Seed error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to seed database" },
      { status: 500 }
    );
  }
}

