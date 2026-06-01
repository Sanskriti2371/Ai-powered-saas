import {NextResponse, NextRequest} from "next/server"
import { PrismaClient } from "@/app/generated/prisma/client"
import { Pool } from "pg"
import { PrismaPg } from "@prisma/adapter-pg"

const pool = new Pool({ connectionString: process.env.DATABASE_URL })
const adapter = new PrismaPg(pool)
const prisma = new PrismaClient({ adapter })

export async function GET(request: NextRequest){
    try {
        const videos = await prisma.video.findMany({
            orderBy: {createdAt: "desc"}
        })
        return NextResponse.json(videos)
    } catch (error) {
      return NextResponse.json({error: "Error fetching videos"}   ,{status: 500})
     } finally {
        await prisma.$disconnect()
      }
    
}