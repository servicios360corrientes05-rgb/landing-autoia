import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const categories = await prisma.masterProduct.findMany({
      select: { category: true },
      distinct: ['category']
    });
    const mapped = categories.map(c => c.category).filter(Boolean);
    return NextResponse.json(mapped);
  } catch (error: any) {
    console.error("Error fetching categories:", error);
    // IMPORTANTE: Devolver array vacío en lugar de status 500
    return NextResponse.json([]);
  }
}
