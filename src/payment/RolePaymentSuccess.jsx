import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import apiRequest from "../lib/apiRequest";

export default function RolePaymentSuccess() {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("session_id");

  const [loading, setLoading] = useState(true);
  const [paymentInfo, setPaymentInfo] = useState(null);
  const [error, setError] = useState(null);

  // Fetch Stripe session info
  useEffect(() => {
    if (!sessionId) {
      setError("No session ID provided");
      setLoading(false);
      return;
    }

    const fetchSession = async () => {
      try {
        const { data } = await apiRequest.get(
          `/stripe/session?sessionId=${sessionId}`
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

  // Call backend to ensure user role creation
  useEffect(() => {
    const processPaymentSuccess = async () => {
      if (!sessionId) return;

      try {
        await apiRequest.get(
          `/role-package-payment-success?sessionId=${sessionId}`
        );
        console.log("Role + Transaction handled by frontend route");
      } catch (err) {
        console.error("Failed to trigger role-package-payment-success:", err);
      }
    };

    processPaymentSuccess();
  }, [sessionId]);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <p className="text-lg text-gray-500">Loading payment details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-screen flex items-center justify-center">
        <p className="text-red-500 text-lg">Error: {error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white rounded-xl shadow-lg max-w-md w-full p-6 md:p-8 text-center">
        <h1 className="text-2xl font-semibold text-green-600 mb-2">
          Payment Successful!
        </h1>
        <p className="text-gray-700 mb-4">Thank you for your purchase.</p>

        <h3 className="text-lg font-medium text-gray-800 mb-3">
          Payment Details
        </h3>
        <ul className="text-left text-sm text-gray-600 space-y-2">
          <li>
            <strong className="text-gray-800">Amount:</strong>{" "}
            {(paymentInfo.amount_total / 100).toFixed(2)}{" "}
            {paymentInfo.currency?.toUpperCase()}
          </li>
          <li>
            <strong className="text-gray-800">Status:</strong>{" "}
            {paymentInfo.payment_status}
          </li>
          <li>
            <strong className="text-gray-800">Receipt Email:</strong>{" "}
            {paymentInfo.customer_details?.email || "N/A"}
          </li>
          <li>
            <strong className="text-gray-800">Payment Method:</strong>{" "}
            {paymentInfo.payment_method_types?.[0] || "N/A"}
          </li>
          <li>
            <strong className="text-gray-800">Invoice URL:</strong>{" "}
            {paymentInfo.invoice ? (
              <a
                href={paymentInfo.invoice}
                target="_blank"
                rel="noreferrer"
                className="text-blue-600 hover:underline"
              >
                View Invoice
              </a>
            ) : (
              "N/A"
            )}
          </li>
        </ul>

        <a
          href="/"
          className="mt-6 inline-block bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-md font-medium transition"
        >
          Back to Home
        </a>
      </div>
    </div>
  );
}
