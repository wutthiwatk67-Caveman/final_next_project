"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function SignupPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSaving(true);

    try {
      // เรียก API ที่เราเขียนด้วย Prisma
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok) {
        setSuccess(true);
        // รอ 2 วินาทีแล้วพาไปหน้า Login
        setTimeout(() => {
          router.push("/login");
        }, 2000);
      } else {
        setError(data.error || "Registration failed");
        setSaving(false);
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
      setSaving(false);
    }
  };

  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "50px auto",
        padding: "30px",
        border: "1px solid #ddd",
        borderRadius: "8px",
        boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
      }}
    >
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
        Create Account
      </h1>

      {success ? (
        <div
          style={{
            color: "green",
            textAlign: "center",
            padding: "20px",
            backgroundColor: "#e6fffa",
            borderRadius: "5px",
          }}
        >
          ✅ Account created successfully!
          <br />
          Redirecting to Login...
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: "15px" }}
        >
          <div>
            <label style={{ fontWeight: "bold" }}>Name</label>
            <input
              type="text"
              name="name"
              required
              value={form.name}
              onChange={handleChange}
              placeholder="Your Name"
              style={{
                width: "100%",
                padding: "10px",
                marginTop: "5px",
                borderRadius: "4px",
                border: "1px solid #ccc",
              }}
            />
          </div>

          <div>
            <label style={{ fontWeight: "bold" }}>Email</label>
            <input
              type="email"
              name="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="name@example.com"
              style={{
                width: "100%",
                padding: "10px",
                marginTop: "5px",
                borderRadius: "4px",
                border: "1px solid #ccc",
              }}
            />
          </div>

          <div>
            <label style={{ fontWeight: "bold" }}>Password</label>
            <input
              type="password"
              name="password"
              required
              value={form.password}
              onChange={handleChange}
              placeholder="Create a password"
              style={{
                width: "100%",
                padding: "10px",
                marginTop: "5px",
                borderRadius: "4px",
                border: "1px solid #ccc",
              }}
            />
          </div>

          {error && (
            <p
              style={{
                color: "red",
                textAlign: "center",
                backgroundColor: "#ffe6e6",
                padding: "5px",
                borderRadius: "4px",
              }}
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={saving}
            style={{
              padding: "12px",
              backgroundColor: "black",
              color: "white",
              cursor: "pointer",
              border: "none",
              borderRadius: "4px",
              fontSize: "16px",
            }}
          >
            {saving ? "Creating Account..." : "Sign Up"}
          </button>
        </form>
      )}

      <p style={{ textAlign: "center", marginTop: "20px", fontSize: "14px" }}>
        Already have an account?{" "}
        <Link href="/login" style={{ color: "blue", fontWeight: "bold" }}>
          Login here
        </Link>
      </p>
    </div>
  );
}
