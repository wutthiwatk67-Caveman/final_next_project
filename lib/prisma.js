// lib/prisma.js
import { PrismaClient } from "@prisma/client";

const globalForPrisma = global;

// ตรวจสอบว่ามี instance เดิมอยู่ไหม ถ้าไม่มีให้สร้างใหม่
export const prisma = globalForPrisma.prisma || new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
