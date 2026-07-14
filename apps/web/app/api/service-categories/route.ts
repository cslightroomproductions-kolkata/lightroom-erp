import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

// GET ALL CATEGORIES
export async function GET() {
  try {
    const categories = await prisma.serviceCategory.findMany({
      orderBy: {
        name: "asc",
      },
    });

    return NextResponse.json(categories);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Failed to fetch categories." },
      { status: 500 }
    );
  }
}

// CREATE CATEGORY
export async function POST(request: Request) {
  try {
    const body = await request.json();

    const category = await prisma.serviceCategory.create({
      data: {
        name: body.name,
        slug: body.slug,
        description: body.description,
      },
    });

    return NextResponse.json(category);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Failed to create category." },
      { status: 500 }
    );
  }
}