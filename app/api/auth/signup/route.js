import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, password } = body;

    // ตรวจสอบว่ากรอกครบไหม
    if (!name || !email || !password) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    // *** แบบง่าย: ไม่ต้อง Hash รหัสผ่าน บันทึกไปตรงๆ เลย ***
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: password, // ใส่รหัสผ่านตรงๆ
      },
    });

    return NextResponse.json({ message: "User created successfully", user });
  } catch (error) {
    if (error.code === "P2002") {
      return NextResponse.json(
        { error: "Email already exists" },
        { status: 409 }
      );
    }
    return NextResponse.json({ error: "Error creating user" }, { status: 500 });
  }
}
