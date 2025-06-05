// GoogleTranslate.tsx
import { useEffect, useRef } from "react";

const GoogleTranslate = () => {
  const translateRef = useRef(null);

  useEffect(() => {
    // Step 1: Force English before anything
    const forceEnglish = () => {
      document.cookie = "googtrans=/en/en; path=/";
      localStorage.setItem("googtrans", "/en/en");
      sessionStorage.setItem("googtrans", "/en/en");
    };

    forceEnglish();

    const scriptId = "google-translate-script";

    const initGoogleTranslate = () => {
      if (
        window.google?.translate &&
        translateRef.current &&
        !translateRef.current.hasChildNodes()
      ) {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: "en",
            autoDisplay: false,
          },
          translateRef.current
        );
      }
    };

    // Prevent re-initializing
    if (!window.googleTranslateInitDone) {
      window.googleTranslateInitDone = true;
      window.loadGoogleTranslate = () => {
        forceEnglish(); // again, just to be safe
        initGoogleTranslate();
      };
    }

    // Inject script if not already added
    if (!document.getElementById(scriptId)) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.src =
        "https://translate.google.com/translate_a/element.js?cb=loadGoogleTranslate";
      script.async = true;
      document.body.appendChild(script);
    } else {
      // Fallback: try re-initialize after a short delay
      const interval = setInterval(() => {
        if (
          window.google?.translate &&
          translateRef.current?.childNodes.length === 0
        ) {
          initGoogleTranslate();
          clearInterval(interval);
        }
      }, 300);

      setTimeout(() => clearInterval(interval), 4000);
    }
  }, []);

  return (
    <div className="relative inline-block">
      <div ref={translateRef} className="text-white" />
    </div>
  );
};

export default GoogleTranslate;
