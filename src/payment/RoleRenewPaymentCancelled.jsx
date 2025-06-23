export default function RoleRenewPaymentCancelled() {
  return (
    <div className="min-h-screen bg-gray-100 px-4 flex items-center justify-center">
      <div className="bg-white border rounded-2xl shadow-md w-full max-w-xl p-8 md:p-10">
        <div className="mb-6">
          <h1 className="text-3xl font-semibold text-red-600">
            Payment Cancelled
          </h1>
          <p className="text-gray-600 mt-1 text-sm">
            Your payment was not completed.
          </p>
        </div>

        <div className="border rounded-lg bg-gray-50 p-5 text-sm text-gray-800">
          <p>
            If this was a mistake or the session expired, you can restart the
            payment process from your dashboard.
          </p>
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
