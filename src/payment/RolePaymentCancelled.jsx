import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

export default function RolePaymentCancelled() {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("session_id");

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (sessionId) {
      // Optionally log or notify backend about the cancellation
      console.log("Cancelled session:", sessionId);
    }

    setTimeout(() => {
      setLoading(false);
    }, 1000); // simulate loading
  }, [sessionId]);

  if (loading) {
    return (
      <div style={styles.container}>
        <p>Verifying cancellation...</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h1 style={{ color: "#d93025" }}>Payment Cancelled</h1>
      <p>Your payment was not completed.</p>

      <p style={{ color: "#888", marginTop: 10 }}>
        If this was a mistake, you can try again anytime.
      </p>

      <div style={{ marginTop: 30 }}>
        <a
          href="/"
          style={{
            padding: "10px 20px",
            backgroundColor: "#0070f3",
            color: "#fff",
            borderRadius: 6,
            textDecoration: "none",
            fontWeight: 500,
          }}
        >
          Back to Home
        </a>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: 600,
    margin: "3rem auto",
    padding: "2rem",
    textAlign: "center",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    borderRadius: 8,
  },
};
