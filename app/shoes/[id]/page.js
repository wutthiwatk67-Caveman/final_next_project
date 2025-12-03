"use client";
import { useState, useEffect, use } from "react"; // 1. เพิ่ม use ตรงนี้
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function ShoeDetailPage({ params }) {
  // 2. แกะค่า id ออกมาจาก Promise params
  const { id } = use(params);

  const router = useRouter();
  const [shoe, setShoe] = useState(null);

  // 1. ดึงข้อมูลมาโชว์
  useEffect(() => {
    // 3. ใช้ id แทน params.id
    fetch(`/api/shoes/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Not found");
        return res.json();
      })
      .then((data) => setShoe(data))
      .catch((err) => console.error(err));
  }, [id]); // 3. ใช้ id ใน dependency array

  // 2. ฟังก์ชันสั่งลบ (Delete Function)
  const handleDelete = async () => {
    const confirmed = confirm(
      `Are you sure you want to delete "${shoe.model_name}"?`
    );

    if (confirmed) {
      try {
        // 3. ใช้ id แทน params.id
        const res = await fetch(`/api/shoes/${id}`, {
          method: "DELETE",
        });

        if (res.ok) {
          alert("Deleted successfully!");
          router.push("/shoes");
        } else {
          alert("Failed to delete.");
        }
      } catch (error) {
        console.error("Error deleting:", error);
      }
    }
  };

  if (!shoe) return <div style={{ padding: 20 }}>Loading...</div>;

  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "40px auto",
        padding: "20px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          border: "1px solid #ddd",
          borderRadius: "8px",
          padding: "20px",
          backgroundColor: "#fff",
        }}
      >
        <h1>{shoe.model_name}</h1>
        <img
          src={shoe.image_url}
          alt={shoe.model_name}
          style={{
            width: "100%",
            maxHeight: "400px",
            objectFit: "contain",
            margin: "20px 0",
          }}
        />
        <h2>Price: {Number(shoe.price).toLocaleString()} THB</h2>
        <p style={{ color: "#555", lineHeight: "1.6" }}>{shoe.description}</p>
      </div>

      <div style={{ marginTop: "20px", display: "flex", gap: "15px" }}>
        <Link href="/shoes">
          <button style={{ padding: "18px 20px", cursor: "pointer" }}>
            ← Back
          </button>
        </Link>

        {/* ตรงนี้ก็ต้องแก้ให้ใช้ id แทน params.id */}
        <Link href={`/shoes/${id}/edit`}>
          <button
            style={{
              padding: "20px 20px",
              backgroundColor: "#4ef07fff",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Edit This Data.
          </button>
        </Link>

        <button
          onClick={handleDelete}
          style={{
            padding: "20px 20px",
            backgroundColor: "#d9534f",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Delete This Shoes.
        </button>
      </div>
    </div>
  );
}
