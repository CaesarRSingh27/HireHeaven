"use client";

import { useCallback, useEffect, useState } from "react";

declare global {
  interface Window {
    Razorpay?: any;
  }
}

export type RazorpayStatus = "loading" | "loaded" | "error";

let loadingPromise: Promise<void> | null = null;

function ensureRazorpay(): Promise<void> {
  if (typeof window === "undefined")
    return Promise.reject(new Error("Checkout is only available in a browser."));
  if (window.Razorpay) return Promise.resolve();
  if (loadingPromise) return loadingPromise;

  let script = document.querySelector<HTMLScriptElement>(
    "script[data-razorpay-checkout]",
  );
  if (script?.dataset.loadState === "error") {
    script.remove();
    script = null;
  }

  const attempt = new Promise<void>((resolve, reject) => {
    const checkoutScript =
      script ?? document.createElement("script");
    checkoutScript.src = "https://checkout.razorpay.com/v1/checkout.js";
    checkoutScript.async = true;
    checkoutScript.dataset.razorpayCheckout = "true";
    checkoutScript.dataset.loadState = "loading";

    let timeout: ReturnType<typeof setTimeout>;
    const cleanup = () => {
      clearTimeout(timeout);
      checkoutScript.removeEventListener("load", onLoad);
      checkoutScript.removeEventListener("error", onError);
    };
    const onLoad = () => {
      cleanup();
      if (!window.Razorpay) {
        checkoutScript.dataset.loadState = "error";
        checkoutScript.remove();
        reject(new Error("Razorpay checkout did not initialize. Please retry."));
        return;
      }
      checkoutScript.dataset.loadState = "loaded";
      resolve();
    };
    const onError = () => {
      cleanup();
      checkoutScript.dataset.loadState = "error";
      checkoutScript.remove();
      reject(
        new Error(
          "Secure checkout could not load. Check your connection and try again.",
        ),
      );
    };

    checkoutScript.addEventListener("load", onLoad, { once: true });
    checkoutScript.addEventListener("error", onError, { once: true });
    timeout = setTimeout(() => {
      onError();
    }, 15_000);

    if (!checkoutScript.isConnected) document.body.appendChild(checkoutScript);
  });

  loadingPromise = attempt;
  void attempt.then(undefined, () => {
    if (!window.Razorpay) loadingPromise = null;
  });
  return attempt;
}

export default function useRazorpay() {
  const [status, setStatus] = useState<RazorpayStatus>("loading");

  const load = useCallback(async () => {
    setStatus("loading");
    try {
      await ensureRazorpay();
      setStatus("loaded");
      return window.Razorpay;
    } catch (error) {
      setStatus("error");
      throw error;
    }
  }, []);

  useEffect(() => {
    let active = true;
    void ensureRazorpay()
      .then(() => {
        if (active) setStatus("loaded");
      })
      .catch(() => {
        if (active) setStatus("error");
      });
    return () => {
      active = false;
    };
  }, []);

  return { status, load };
}
