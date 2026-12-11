// app/components/WebUpdateHandler.tsx
import React, { useEffect, useState } from "react";

export default function WebUpdateHandler({
  children
}: {
  children: React.ReactNode;
}) {
  const [newVersionAvailable, setNewVersionAvailable] = useState(false);

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.getRegistration().then((registration) => {
        if (!registration) return;

        // وقتی یک ServiceWorker جدید شروع به نصب کرد
        registration.addEventListener("updatefound", () => {
          const newWorker = registration.installing;
          if (newWorker) {
            newWorker.addEventListener("statechange", () => {
              if (
                newWorker.state === "installed" &&
                navigator.serviceWorker.controller
              ) {
                setNewVersionAvailable(true);
              }
            });
          }
        });
      });

      // وقتی service worker کنترلر تغییر کرد (مثلاً بعد آپدیت)
      navigator.serviceWorker.addEventListener("controllerchange", () => {
        window.location.reload();
      });
    }
  }, []);

  return (
    <>
      {newVersionAvailable ? (
        <div
          style={{
            position: "fixed",
            bottom: 10,
            width: "100%",
            backgroundColor: "#ffd",
            padding: 10,
            textAlign: "center",
            zIndex: 9999,
            boxShadow: "0 -2px 5px rgba(0,0,0,0.2)"
          }}
        >
          <span>نسخه جدید اپلیکیشن آماده است.</span>
          <button
            style={{
              marginLeft: 10,
              padding: "5px 10px",
              cursor: "pointer",
              fontWeight: "bold"
            }}
            onClick={() => {
              window.location.reload();
            }}
          >
            آپدیت کن
          </button>
        </div>
      ) : null}
      {children}
    </>
  );
}
