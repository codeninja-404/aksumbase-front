import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import apiRequest from "../lib/apiRequest";

export default function RoleRenewPaymentSucces() {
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
          `/role-renew/stripe/session?sessionId=${sessionId}`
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

  // Notify backend of successful role payment
  useEffect(() => {
    const processPaymentSuccess = async () => {
      if (!sessionId) return;

      try {
        await apiRequest.get(
          `/renew-role-package-payment-success?sessionId=${sessionId}`
        );
        console.log("Role + Transaction handled by frontend route");
      } catch (err) {
        console.error(
          "Failed to trigger renew-role-package-payment-success:",
          err
        );
      }
    };

    processPaymentSuccess();
  }, [sessionId]);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-500 text-base">Loading payment details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-50">
        <p className="text-red-600 text-base font-medium">Error: {error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 px-4 flex items-center justify-center">
      <div className="bg-white border rounded-2xl shadow-md w-full max-w-xl p-8 md:p-10">
        <div className="mb-6">
          <h1 className="text-3xl font-semibold text-green-600">
            Payment Successful
          </h1>
          <p className="text-gray-600 mt-1 text-sm">
            Your payment has been processed successfully.
          </p>
        </div>

        <div className="border rounded-lg bg-gray-50 p-5 space-y-4 text-sm text-gray-800">
          <div className="flex justify-between">
            <span className="font-medium">Amount:</span>
            <span>
              {(paymentInfo.amount_total / 100).toFixed(2)}{" "}
              {paymentInfo.currency?.toUpperCase()}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium">Status:</span>
            <span className="capitalize">{paymentInfo.payment_status}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium">Receipt Email:</span>
            <span>{paymentInfo.customer_details?.email || "N/A"}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium">Payment Method:</span>
            <span>{paymentInfo.payment_method_types?.[0] || "N/A"}</span>
          </div>
          {/* <div className="flex justify-between">
            <span className="font-medium">Invoice:</span>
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
          </div> */}
        </div>

        <div className="mt-8 text-right">
          <a
            href="/"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md text-sm font-medium"
          >
            Back to Home
          </a>
        </div>
      </div>
    </div>
  );
}
