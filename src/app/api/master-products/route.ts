import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const returnAll = searchParams.get("all") === "true";

  try {
    const totalDb = await prisma.masterProduct.count();
    
    if (totalDb > 0) {
      if (returnAll) {
        const products = await prisma.masterProduct.findMany({ orderBy: { createdAt: "desc" } });
        return NextResponse.json({ products });
      } else {
        const search = searchParams.get("search") || "";
        const category = searchParams.get("category") || "";
        const page = parseInt(searchParams.get("page") || "1", 10);
        const limit = parseInt(searchParams.get("limit") || "20", 10);
        const skip = (page - 1) * limit;

        const where: any = {};
        if (category) where.category = category;
        if (search) {
          where.OR = [
            { title: { contains: search, mode: "insensitive" } },
            { brand: { contains: search, mode: "insensitive" } },
            { sku: { contains: search, mode: "insensitive" } },
          ];
        }

        const [products, total] = await Promise.all([
          prisma.masterProduct.findMany({ where, orderBy: { createdAt: "desc" }, skip, take: limit }),
          prisma.masterProduct.count({ where }),
        ]);

        return NextResponse.json({ products, total, page, totalPages: Math.ceil(total / limit) });
      }
    } else {
       // La DB está vacía, devolvemos formato estándar vacío.
       return NextResponse.json({ products: [], total: 0, page: 1, totalPages: 0 });
    }
  } catch (error: any) {
    console.error("Error consultando DB para master-products:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
