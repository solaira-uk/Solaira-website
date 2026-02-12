 export default function Home() {
  return (
    <main
      style={{
        backgroundColor: "#000000",
        color: "#E6C068",
        minHeight: "100vh",
        padding: "80px 10%",
        fontFamily: "serif",
        letterSpacing: "0.5px",
      }}
    >
      <h1
        style={{
          fontSize: "64px",
          fontWeight: "500",
          marginBottom: "20px",
        }}
      >
        SOLAIRA
      </h1>

      <p
        style={{
          fontSize: "22px",
          maxWidth: "600px",
          lineHeight: "1.6",
          color: "#d4af37",
        }}
      >
        Where science meets wisdom.
      </p>

      <button
        style={{
          marginTop: "40px",
          padding: "14px 32px",
          backgroundColor: "transparent",
          color: "#E6C068",
          border: "1px solid #E6C068",
          fontSize: "16px",
          cursor: "pointer",
          transition: "all 0.3s ease",
        }}
      >
        Enter the Flame
      </button>
    </main>
  );
}
 