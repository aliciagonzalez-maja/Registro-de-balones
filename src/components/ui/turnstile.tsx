"use client";

import { useEffect, useRef, useCallback } from "react";

/**
 * Props for the {@link TurnstileWidget} component.
 */
interface TurnstileProps {
  onVerify: (token: string) => void;
}

/**
 * Renders a Cloudflare Turnstile CAPTCHA widget.
 * Automatically loads the Turnstile script and renders the widget in a container div.
 * Returns null if `NEXT_PUBLIC_TURNSTILE_SITE_KEY` is not configured.
 * Cleans up the widget on unmount.
 */
export function TurnstileWidget({ onVerify }: TurnstileProps) {
  const ref = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | undefined>();

  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  const renderWidget = useCallback(() => {
    if (!ref.current || !window.turnstile || !siteKey) return;

    widgetId.current = window.turnstile.render(ref.current, {
      sitekey: siteKey,
      callback: (token: string) => onVerify(token),
      "error-callback": () => onVerify(""),
    });
  }, [onVerify, siteKey]);

  useEffect(() => {
    if (document.getElementById("cf-turnstile-script")) {
      renderWidget();
      return;
    }

    const script = document.createElement("script");
    script.id = "cf-turnstile-script";
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
    script.async = true;
    script.defer = true;
    script.integrity = "sha384-iduun9kSqDEYHQyGVODPdLrbCTeFiiAVqmkuW7HHUy6UQ3wB0HxVkk7H2t5H1dij";
    script.crossOrigin = "anonymous";
    script.onload = renderWidget;
    document.body.appendChild(script);

    return () => {
      if (widgetId.current && window.turnstile) {
        window.turnstile.remove(widgetId.current);
      }
    };
  }, [renderWidget]);

  if (!siteKey) return null;

  return <div ref={ref} className="flex justify-center my-4" />;
}

/**
 * Extends the global Window interface with Turnstile properties.
 */
declare global {
  interface Window {
    turnstile?: {
      render: (container: HTMLElement, options: {
        sitekey: string;
        callback: (token: string) => void;
        "error-callback"?: () => void;
      }) => string;
      remove: (widgetId: string) => void;
    };
  }
}
