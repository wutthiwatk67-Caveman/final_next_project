"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function NewShoePage() {
  const router = useRouter();

  // 1. ปรับ State ให้ตรงกับคอลัมน์ในตาราง dc_shoes
  const [form, setForm] = useState({
    model_name: "",
    price: "",
    image_url: "",
    description: "",
  });

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function onSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      // 2. เปลี่ยน Endpoint ไปที่ /api/shoes
      const res = await fetch("/api/shoes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          price: parseFloat(form.price), // แปลงราคาเป็นตัวเลข
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Create failed");

      // 3. เมื่อเสร็จแล้วให้เด้งกลับไปหน้าหน้ารายละเอียดสินค้านั้น
      router.push(`/shoes/${data.id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div style={{ maxWidth: 640, margin: "24px auto", padding: "20px" }}>
      <h1>Add New Shoe</h1>

      <form onSubmit={onSubmit} style={{ display: "grid", gap: 12 }}>
        {/* Model Name */}
        <div>
          <label>Model Name:</label>
          <input
            name="model_name"
            placeholder="Ex: DC Manteca 4"
            value={form.model_name}
            onChange={onChange}
            required
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        {/* Price */}
        <div>
          <label>Price (THB):</label>
          <input
            name="price"
            type="number"
            placeholder="Ex: 2500"
            value={form.price}
            onChange={onChange}
            required
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        {/* Image URL */}
        <div>
          <label>Image URL:</label>
          <input
            name="image_url"
            placeholder="Paste image link here..."
            value={form.image_url}
            onChange={onChange}
            required
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        {/* Description */}
        <div>
          <label>Description:</label>
          <textarea
            name="description"
            placeholder="Shoe details..."
            rows={4}
            value={form.description}
            onChange={onChange}
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <button
          disabled={saving}
          style={{
            padding: "10px",
            backgroundColor: "black",
            color: "white",
            cursor: "pointer",
          }}
        >
          {saving ? "Saving..." : "Create Shoe"}
        </button>

        {error && <div style={{ color: "crimson" }}>{error}</div>}
      </form>

      <p style={{ marginTop: "20px" }}>
        <Link href="/shoes">← Back to Collection</Link>
      </p>
    </div>
  );
}
