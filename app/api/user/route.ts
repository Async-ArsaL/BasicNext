import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const client = new PrismaClient({
  adapter,
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const user = await client.user.create({
      data: {
        username: body.username,
        password: body.password,
      },
    });

    return NextResponse.json({
      message: "User created successfully",
      user,
    });

  } catch (error: any) {
    console.error("ERROR:", error);

    return NextResponse.json(
      { message: error.message },
      { status: 500 }
    );
  }
}