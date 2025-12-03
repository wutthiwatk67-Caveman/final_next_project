import { NextResponse } from "next/server";

export function middleware(request) {
  // 1. เช็คว่ามี Cookie ชื่อ 'mysession' ไหม
  const session = request.cookies.get("mysession")?.value;

  // 2. ถ้าไม่มี -> ดีดกลับไปหน้า Login
  if (!session) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // 3. ถ้ามี -> ให้ผ่านไปได้เลย
  return NextResponse.next();
}

// บังคับใช้หน้า /shoes/new และ /shoes/../edit
export const config = {
  matcher: ["/shoes/new", "/shoes/:path*/edit"],
};
