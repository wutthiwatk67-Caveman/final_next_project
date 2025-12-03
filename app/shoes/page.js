"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function ShoesPage() {
  const [shoes, setShoes] = useState([]);

  useEffect(() => {
    fetch("/api/shoes")
      .then((res) => res.json())
      .then((data) => setShoes(data));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>DC Shoes Collection</h1>
      <Link href="/shoes/new" style={{ color: "blue", fontWeight: "bold" }}>
        + Add New Shoe
      </Link>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        {shoes.map((shoe) => (
          <div
            key={shoe.id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              borderRadius: "8px",
            }}
          >
            <img
              src={shoe.image_url}
              alt={shoe.model_name}
              style={{ width: "100%", height: "200px", objectFit: "cover" }}
            />
            <h3>{shoe.model_name}</h3>
            <p>Price: {shoe.price} THB</p>
            <Link href={`/shoes/${shoe.id}`}>View Details</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
