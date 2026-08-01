"use client";

import { useEffect, useRef } from "react";

type TradingViewChartProps = {
  symbol: string;
  label: string;
  theme: "light" | "dark" | null;
};

export function TradingViewChart({ symbol, label, theme }: TradingViewChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) {
      return;
    }

    if (!theme) {
      return;
    }

    const widget = container.querySelector<HTMLElement>(".tradingview-widget-container__widget");
    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";
    script.type = "text/javascript";
    script.async = true;
    script.innerHTML = JSON.stringify({
      autosize: true,
      symbol,
      interval: "D",
      timezone: "exchange",
      theme,
      style: "1",
      locale: "tr",
      withdateranges: true,
      hide_side_toolbar: false,
      hide_top_toolbar: false,
      hide_legend: false,
      hide_volume: false,
      allow_symbol_change: false,
      save_image: true,
      calendar: false,
      support_host: "https://www.tradingview.com",
    });

    container.appendChild(script);

    return () => {
      script.remove();
      widget?.replaceChildren();
      container.querySelectorAll("iframe").forEach((iframe) => iframe.remove());
    };
  }, [symbol, theme]);

  const attributionSymbol = symbol.replace(":", "-");

  return (
    <div
      className="tradingview-widget-container"
      ref={containerRef}
      style={{ height: "100%", width: "100%" }}
    >
      <div
        className="tradingview-widget-container__widget"
        style={{ height: "calc(100% - 32px)", width: "100%" }}
      />
      <div className="tradingview-widget-copyright">
        <a
          href={`https://www.tradingview.com/symbols/${attributionSymbol}/?utm_source=ekorota&utm_medium=widget&utm_campaign=advanced-chart`}
          rel="noopener nofollow"
          target="_blank"
        >
          <span className="blue-text">{label} grafiği</span>
        </a>
        <span className="trademark"> by TradingView</span>
      </div>
    </div>
  );
}
