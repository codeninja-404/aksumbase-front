export default function RolePaymentCancelled() {
  return (
    <div className="h-screen w-full flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white shadow-xl rounded-lg p-6 max-w-md w-full text-center">
        <h1 className="text-2xl font-semibold text-red-600 mb-2">
          Payment Cancelled
        </h1>
        <p className="text-gray-700">Your payment was not completed.</p>
        <p className="text-gray-500 mt-2">
          If this was a mistake, you can try again anytime.
        </p>

        <a
          href="/"
          className="mt-6 inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2 rounded transition"
        >
          Back to Home
        </a>
      </div>
    </div>
  );
}
