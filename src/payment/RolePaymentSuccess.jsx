import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import apiRequest from "../lib/apiRequest"; // Assuming this is axios or similar

export default function RolePaymentSuccess() {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("session_id");

  const [loading, setLoading] = useState(true);
  const [paymentInfo, setPaymentInfo] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!sessionId) {
      setError("No session ID provided");
      setLoading(false);
      return;
    }

    const fetchSession = async () => {
      try {
        const { data } = await apiRequest.get(
          `/api/stripe/session?sessionId=${sessionId}`
        );

        if (!data) throw new Error("Failed to fetch session");

        setPaymentInfo(data);
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchSession();
  }, [sessionId]);

  if (loading) {
    return (
      <div style={styles.container}>
        <p>Loading payment details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.container}>
        <p style={{ color: "red" }}>Error: {error}</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h1>Payment Successful!</h1>
      <p>Thank you for your purchase.</p>

      <h3>Payment Details</h3>
      <ul style={styles.list}>
        <li>
          <strong>Amount:</strong> {(paymentInfo.amount_total / 100).toFixed(2)}{" "}
          {paymentInfo.currency.toUpperCase()}
        </li>
        <li>
          <strong>Status:</strong> {paymentInfo.payment_status}
        </li>
        <li>
          <strong>Receipt Email:</strong>{" "}
          {paymentInfo.customer_details?.email || "N/A"}
        </li>
        <li>
          <strong>Payment Method:</strong>{" "}
          {paymentInfo.payment_method_types?.[0] || "N/A"}
        </li>
        <li>
          <strong>Invoice URL:</strong>{" "}
          {paymentInfo.invoice ? (
            <a
              href={paymentInfo.invoice}
              target="_blank"
              rel="noreferrer"
              style={{ color: "#0070f3" }}
            >
              View Invoice
            </a>
          ) : (
            "N/A"
          )}
        </li>
      </ul>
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
  list: {
    listStyleType: "none",
    paddingLeft: 0,
    textAlign: "left",
    marginTop: "1rem",
  },
};
