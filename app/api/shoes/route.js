import { NextResponse } from "next/server";
import { mysqlPool } from "@/utils/db"; // ตรวจสอบว่า path db.js ของคุณถูกต้อง

export async function GET(request) {
  const promisePool = mysqlPool.promise();
  const [rows] = await promisePool.query("SELECT * FROM dc_shoes");
  return NextResponse.json(rows);
}

export async function POST(request) {
  const body = await request.json();
  const { model_name, price, image_url, description } = body;

  const promisePool = mysqlPool.promise();
  const [result] = await promisePool.query(
    "INSERT INTO dc_shoes (model_name, price, image_url, description) VALUES (?, ?, ?, ?)",
    [model_name, price, image_url, description]
  );

  return NextResponse.json({ id: result.insertId, message: "Shoe added" });
}
