import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { UserModel } from "@/models/User";

export async function POST(request: NextRequest) {
  try {
    await connectToDatabase();
    const { username, password } = await request.json();

    if (!username || !password) {
      return NextResponse.json(
        { error: "Username and password are required" },
        { status: 400 }
      );
    }

    // Query user from MongoDB
    const user = await UserModel.findOne({ username: username.trim().toLowerCase() });

    if (!user || user.passwordHash !== password) {
      return NextResponse.json(
        { error: "Invalid credentials. Access denied." },
        { status: 401 }
      );
    }

    // Update lastLogin timestamp in MongoDB
    user.lastLogin = new Date().toISOString();
    await user.save();

    const response = NextResponse.json({
      success: true,
      user: {
        username: user.username,
        name: user.name,
        role: user.role,
      },
    });

    // Set secure auth cookie
    response.cookies.set("pact_auth", "true", {
      httpOnly: false,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: "/",
    });

    return response;
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Login failed" }, { status: 500 });
  }
}

export async function DELETE() {
  const response = NextResponse.json({ success: true, message: "Logged out" });
  response.cookies.set("pact_auth", "", {
    httpOnly: false,
    maxAge: 0,
    path: "/",
  });
  return response;
}

