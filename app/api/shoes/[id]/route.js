import { NextResponse } from "next/server";
import { mysqlPool } from "@/utils/db";

// 1. GET (ดึงข้อมูลรายตัว)
export async function GET(request, { params }) {
  const id = params.id;
  const promisePool = mysqlPool.promise();

  // ⚠️ จุดที่ต้องเช็ค: ต้องเป็น FROM dc_shoes (ไม่ใช่ attractions)
  const [rows] = await promisePool.query(
    "SELECT * FROM dc_shoes WHERE id = ?",
    [id]
  );

  if (rows.length === 0) {
    return NextResponse.json({ error: "Shoe not found" }, { status: 404 });
  }
  return NextResponse.json(rows[0]);
}

// 2. PUT (แก้ไขข้อมูล)
export async function PUT(request, { params }) {
  const id = params.id;
  const body = await request.json();
  const { model_name, price, image_url, description } = body;

  const promisePool = mysqlPool.promise();

  // ⚠️ จุดที่ต้องเช็ค: ชื่อตารางและชื่อคอลัมน์ต้องตรงกับ db ใหม่
  await promisePool.query(
    "UPDATE dc_shoes SET model_name = ?, price = ?, image_url = ?, description = ? WHERE id = ?",
    [model_name, price, image_url, description, id]
  );

  return NextResponse.json({ message: "Shoe updated successfully" });
}

// 3. DELETE (ลบข้อมูล)
export async function DELETE(request, { params }) {
  const id = params.id;
  const promisePool = mysqlPool.promise();

  // ⚠️ จุดที่ต้องเช็ค: ต้องเป็น FROM dc_shoes
  await promisePool.query("DELETE FROM dc_shoes WHERE id = ?", [id]);

  return NextResponse.json({ message: "Shoe deleted successfully" });
}
