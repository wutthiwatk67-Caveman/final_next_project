import Link from "next/link";

export default function Home() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        fontFamily: "sans-serif",
      }}
    >
      <h1>Welcome to DC Shoes Catalog</h1>
      <p>Please login to manage the collection.</p>

      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        {/* ปุ่มไปหน้า Login */}
        <Link href="/login">
          <button
            style={{
              padding: "15px 30px",
              fontSize: "18px",
              cursor: "pointer",
              backgroundColor: "black",
              color: "white",
              border: "none",
              borderRadius: "5px",
            }}
          >
            Log In
          </button>
        </Link>

        {/* ปุ่มไปหน้า Sign Up */}
        <Link href="/signup">
          <button
            style={{
              padding: "15px 30px",
              fontSize: "18px",
              cursor: "pointer",
              backgroundColor: "white",
              color: "black",
              border: "2px solid black",
              borderRadius: "5px",
            }}
          >
            Sign Up
          </button>
        </Link>
      </div>

      <div style={{ marginTop: "40px" }}>
        <Link
          href="/shoes"
          style={{ color: "#555", textDecoration: "underline" }}
        >
          Or view catalog as Guest
        </Link>
      </div>
    </div>
  );
}
