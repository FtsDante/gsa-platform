'use client';

export default function Home() {
  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "sans-serif" }}>
      {/* Left Sidebar */}
      <div style={{ 
        width: 280, 
        backgroundColor: "#ffffff", 
        padding: 32,
        display: "flex", 
        flexDirection: "column", 
        gap: 24,
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
        borderRight: "1px solid #e5e7eb"
      }}>
        <div style={{ marginBottom: 16 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: "#1a202c", margin: 0 }}>Menu</h2>
        </div>
        <a 
          href="/products" 
          style={{ 
            color: "#1a202c", 
            textDecoration: "none", 
            fontSize: 20, 
            fontWeight: 500, 
            padding: "16px 20px", 
            backgroundColor: "#f3f4f6",
            borderRadius: 12,
            textAlign: "center",
            transition: "all 0.2s ease",
            border: "none",
            cursor: "pointer"
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "#e5e7eb";
            e.currentTarget.style.transform = "translateY(-2px)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "#f3f4f6";
            e.currentTarget.style.transform = "translateY(0)";
          }}
        >
           Go to Products
        </a>
        <a 
          href="/PropertyOPS" 
          style={{ 
            color: "#1a202c", 
            textDecoration: "none", 
            fontSize: 20, 
            fontWeight: 500, 
            padding: "16px 20px", 
            backgroundColor: "#f3f4f6",
            borderRadius: 12,
            textAlign: "center",
            transition: "all 0.2s ease",
            border: "none",
            cursor: "pointer"
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "#e5e7eb";
            e.currentTarget.style.transform = "translateY(-2px)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "#f3f4f6";
            e.currentTarget.style.transform = "translateY(0)";
          }}
        >
           PropertyOPS Preview
        </a>
      </div>

      {/* Main Content */}
      <main style={{ 
        flex: 1, 
        padding: 24, 
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        position: "relative",
        overflow: "hidden"
      }}>
        <video 
          autoPlay 
          loop 
          muted 
          style={{ 
            position: "absolute", 
            top: 0, 
            left: 0, 
            width: "100%", 
            height: "100%", 
            objectFit: "cover",
            zIndex: -1
          }}
        >
          <source src="/background-video.mp4" type="video/mp4" />
        </video>
        <h1 style={{ fontSize: 64, margin: 0, position: "relative", zIndex: 1, color: "white", textShadow: "2px 2px 4px rgba(0,0,0,0.5)" }}>GSA Project</h1>
        <p style={{ marginTop: 16, fontSize: 22, position: "relative", zIndex: 1, color: "white", textShadow: "2px 2px 4px rgba(0,0,0,0.5)" }}>
          Home page is working
          <p>Come and see the test</p>
        </p>
      </main>
    </div>
  );
}

