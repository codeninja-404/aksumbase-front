import { useEffect, useRef } from "react";

const GoogleTranslate = ({ isMapsLoaded = false }) => {
  const translateRef = useRef(null);

  useEffect(() => {
    // Force English as default language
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
        try {
          new window.google.translate.TranslateElement(
            {
              pageLanguage: "en",
              autoDisplay: false,
              layout:
                window.google.translate.TranslateElement.InlineLayout.SIMPLE,
            },
            translateRef.current
          );
          console.log("Google Translate initialized successfully");
        } catch (err) {
          console.error("Google Translate initialization error:", err);
          if (translateRef.current) {
            translateRef.current.innerHTML = "Translation unavailable";
          }
        }
      } else {
        console.warn(
          "Google Translate API not ready or element already initialized"
        );
      }
    };

    // Load script only if Maps API is loaded and script not already added
    if (isMapsLoaded && !document.getElementById(scriptId)) {
      window.googleTranslateInitDone = true;
      window.loadGoogleTranslate = () => {
        forceEnglish();
        initGoogleTranslate();
      };

      const script = document.createElement("script");
      script.id = scriptId;
      script.src =
        "https://translate.google.com/translate_a/element.js?cb=loadGoogleTranslate";
      script.async = true;
      script.onerror = () => {
        console.error("Failed to load Google Translate script");
        if (translateRef.current) {
          translateRef.current.innerHTML = "Translation unavailable";
        }
      };
      document.body.appendChild(script);

      return () => {
        if (document.getElementById(scriptId)) {
          document.body.removeChild(script);
        }
        delete window.googleTranslateInitDone;
        delete window.loadGoogleTranslate;
      };
    } else if (isMapsLoaded) {
      // Retry initialization if script exists but API not ready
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
  }, [isMapsLoaded]);

  return (
    <div className="relative inline-block">
      <div ref={translateRef} className="text-white" />
    </div>
  );
};

export default GoogleTranslate;
