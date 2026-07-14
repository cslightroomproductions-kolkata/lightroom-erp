import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

// GET SINGLE PACKAGE
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const pkg = await prisma.package.findUnique({
    where: {
      id: Number(id),
    },
    include: {
      serviceCategory: true,
    },
  });

  return NextResponse.json(pkg);
}

// UPDATE
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();

  const pkg = await prisma.package.update({
    where: {
      id: Number(id),
    },
    data: body,
  });

  return NextResponse.json(pkg);
}

// DELETE
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  await prisma.package.delete({
    where: {
      id: Number(id),
    },
  });

  return NextResponse.json({
    success: true,
  });
}