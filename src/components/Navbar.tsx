import Link from "next/link";

export default function Navbar() {
  return (
    <nav>
      <div className="container nav-inner">
        {/* Left side: Photo */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <img
            src="/faisal.jpg"
            alt="Faisal Hayat"
            style={{ width: "80px", height: "80px", borderRadius: "50%" }}
          />
        </div>

        {/* Center: Name */}
        <h1 style={{ fontSize: "20px", fontWeight: "bold", color: "#0dcaf0" }}>
          Faisal Hayat Portfolio
        </h1>

        {/* Right side: Navigation */}
        <div style={{ display: "flex", gap: "20px" }}>
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </div>
    </nav>
  );
}
