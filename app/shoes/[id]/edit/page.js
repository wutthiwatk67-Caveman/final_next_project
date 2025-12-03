"use client";
import { useEffect, useState, use } from "react"; // 1. เพิ่ม import use
import { useRouter } from "next/navigation"; // เอา useParams ออก
import Link from "next/link";

// 2. รับ props params เข้ามา
export default function EditShoePage({ params }) {
  // 3. ใช้ use() แกะค่า id ออกจาก params (แก้ปัญหา Next.js 15)
  const { id } = use(params);

  const router = useRouter();

  const [form, setForm] = useState({
    model_name: "",
    price: "",
    image_url: "",
    description: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // ดึงข้อมูลเดิม
  useEffect(() => {
    (async () => {
      // ใช้ id ที่แกะมาจาก use(params)
      const res = await fetch(`/api/shoes/${id}`);
      const data = await res.json();

      if (res.ok) {
        setForm({
          model_name: data.model_name ?? "",
          price: data.price ?? "",
          image_url: data.image_url ?? "",
          description: data.description ?? "",
        });
      } else {
        setError(data?.error || "Not found");
      }
      setLoading(false);
    })();
  }, [id]);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // บันทึกการแก้ไข
  async function onSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      // ใช้ id ตรงนี้ด้วย
      const res = await fetch(`/api/shoes/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          price: parseFloat(form.price),
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Update failed");

      router.push(`/shoes/${id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <div>Loading...</div>;

  return (
    <div style={{ maxWidth: 640, margin: "24px auto", padding: "20px" }}>
      <h1>Edit Shoes Data</h1>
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
          <label>Price:</label>
          <input
            name="price"
            type="number"
            placeholder="Price"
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
            placeholder="Image Link"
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
            placeholder="Detail"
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
            cursor: "pointer",
            backgroundColor: "#333",
            color: "#fff",
          }}
        >
          {saving ? "Saving..." : "Save changes"}
        </button>

        {error && <div style={{ color: "crimson" }}>{error}</div>}
      </form>

      <p style={{ marginTop: "20px" }}>
        <Link href={`/shoes/${id}`}>Cancel</Link>
      </p>
    </div>
  );
}
