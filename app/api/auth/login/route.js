import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request) {
  try {
    const body = await request.json();
    const { email, password } = body;

    // 1. ค้นหา User
    const user = await prisma.user.findUnique({
      where: { email: email },
    });

    // 2. *** แบบง่าย: เช็คว่ารหัสผ่านตรงกันเป๊ะๆ ไหม ***
    if (!user || user.password !== password) {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 }
      );
    }

    // 3. *** แบบง่าย: สร้าง Cookie แค่บอกว่า login แล้ว (ไม่ต้องใช้ Token ยาวๆ) ***
    const response = NextResponse.json({ message: "Login successful" });

    // ตั้งชื่อ Cookie ว่า 'mysession' ค่าเป็น ID ของ User
    response.cookies.set("mysession", user.id.toString(), {
      httpOnly: true,
      path: "/",
    });

    return response;
  } catch (error) {
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
