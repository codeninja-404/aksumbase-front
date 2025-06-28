import { useEffect, useRef, useState } from "react";
import { PhotoIcon } from "@heroicons/react/24/outline";
const UploadWidget = ({
  uwConfig,
  setPublicId,
  handleFileChange,
  setState,
}) => {
  const uploadWidgetRef = useRef(null);
  const uploadButtonRef = useRef(null);
  const [isScriptLoaded, setIsScriptLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // First, ensure the Cloudinary script is loaded
  useEffect(() => {
    if (!document.getElementById("cloudinary-script")) {
      const script = document.createElement("script");
      script.id = "cloudinary-script";
      script.src = "https://upload-widget.cloudinary.com/global/all.js";
      script.async = true;
      script.onload = () => setIsScriptLoaded(true);

      document.body.appendChild(script);
    } else if (window.cloudinary) {
      setIsScriptLoaded(true);
    }

    return () => {
      // Cleanup if needed
      const existingScript = document.getElementById("cloudinary-script");
      if (existingScript && !window.cloudinary) {
        document.body.removeChild(existingScript);
      }
    };
  }, []);

  // Then initialize the widget once the script is loaded
  useEffect(() => {
    if (!isScriptLoaded || !uploadButtonRef.current) return;

    const initializeUploadWidget = () => {
      // Create upload widget
      uploadWidgetRef.current = window.cloudinary.createUploadWidget(
        uwConfig,
        (error, result) => {
          if (error) {
            console.error("Upload error:", error);
          }

          if (!error && result && result.event === "success") {
            console.log("Upload successful:", result.info);

            // Support both callback patterns
            if (handleFileChange) {
              handleFileChange(result.info.secure_url);
            }

            if (setState) {
              setState((prev) => [...prev, result.info.secure_url]);
            }
          }
        }
      );

      // Add click event to open widget
      const handleUploadClick = () => {
        if (uploadWidgetRef.current) {
          setIsLoading(true);
          uploadWidgetRef.current.open();
          // Reset loading state when widget closes
          const checkWidgetClosed = setInterval(() => {
            if (!document.querySelector(".cloudinary-widget")) {
              setIsLoading(false);
              clearInterval(checkWidgetClosed);
            }
          }, 500);
        } else {
          console.error("Upload widget not initialized");
        }
      };

      const buttonElement = uploadButtonRef.current;
      buttonElement.addEventListener("click", handleUploadClick);

      // Cleanup
      return () => {
        buttonElement.removeEventListener("click", handleUploadClick);
      };
    };

    const cleanup = initializeUploadWidget();
    return cleanup;
  }, [isScriptLoaded, uwConfig, setPublicId, handleFileChange, setState]);

  return (
    <button
      ref={uploadButtonRef}
      type="button"
      id="upload_widget"
      disabled={isLoading}
      className="w-full flex items-center justify-center py-2 px-4 border border-[#1677ff] rounded-md shadow-sm text-sm font-medium text-[#1677ff] bg-white hover:bg-[#1677ff]/10 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#1677ff] disabled:opacity-50"
    >
      {isLoading ? (
        <>
          <svg
            className="animate-spin -ml-1 mr-2 h-4 w-4 text-[#1677ff]"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
          Uploading...
        </>
      ) : (
        <>
          <PhotoIcon className="h-5 w-5 mr-2" />
          Upload
        </>
      )}
    </button>
  );
};

export default UploadWidget;
