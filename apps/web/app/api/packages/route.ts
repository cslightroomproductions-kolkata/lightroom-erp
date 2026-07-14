import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

// GET ALL PACKAGES
export async function GET() {
  const packages = await prisma.package.findMany({
    include: {
      serviceCategory: true,
    },
    orderBy: {
      name: "asc",
    },
  });

  return NextResponse.json(packages);
}

// CREATE PACKAGE
export async function POST(request: Request) {
  const body = await request.json();

  const pkg = await prisma.package.create({
    data: {
      name: body.name,
      serviceCategoryId: Number(body.serviceCategoryId),
      price: Number(body.price),

      coverage: body.coverage,

      photographers: Number(body.photographers),

      videographers: Number(body.videographers),

      editors: Number(body.editors),

      drone: body.drone,

      preWedding: body.preWedding,

      albumSize: body.albumSize,

      albumSheets: body.albumSheets
        ? Number(body.albumSheets)
        : null,

      editedPhotos: body.editedPhotos
        ? Number(body.editedPhotos)
        : null,

      cinematicFilm: body.cinematicFilm,

      teaser: body.teaser,

      reels: Number(body.reels),

      coffeeBook: body.coffeeBook,

      frames: Number(body.frames),

      usb: body.usb,

      giftBox: body.giftBox,

      cloudBackup: body.cloudBackup,

      deliveryDays: body.deliveryDays
        ? Number(body.deliveryDays)
        : null,

      description: body.description,
    },
  });

  return NextResponse.json(pkg);
}