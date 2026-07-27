"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

type Market = {
  symbol: string;
  name: string;
  category: "Endeksler" | "Hisseler" | "Kripto" | "Emtialar";
  price: string;
  change: number;
  currency: string;
  open: string;
  high: string;
  low: string;
  volume: string;
  seed: number[];
};

const markets: Market[] = [
  {
    symbol: "SPX",
    name: "S&P 500",
    category: "Endeksler",
    price: "6.414,18",
    change: 0.38,
    currency: "USD",
    open: "6.389,42",
    high: "6.427,11",
    low: "6.371,08",
    volume: "2,84 Mr",
    seed: [42, 46, 44, 49, 52, 50, 55, 58, 54, 61, 65, 63, 68, 72, 70, 77],
  },
  {
    symbol: "NDX",
    name: "Nasdaq 100",
    category: "Endeksler",
    price: "23.418,09",
    change: 0.62,
    currency: "USD",
    open: "23.251,84",
    high: "23.461,37",
    low: "23.198,42",
    volume: "4,12 Mr",
    seed: [44, 43, 47, 51, 49, 55, 53, 59, 64, 61, 67, 71, 69, 76, 80, 84],
  },
  {
    symbol: "AAPL",
    name: "Apple",
    category: "Hisseler",
    price: "213,88",
    change: -0.31,
    currency: "USD",
    open: "214,72",
    high: "216,08",
    low: "212,91",
    volume: "46,8 Mn",
    seed: [68, 72, 70, 74, 71, 69, 66, 68, 65, 62, 64, 60, 58, 61, 59, 57],
  },
  {
    symbol: "NVDA",
    name: "NVIDIA",
    category: "Hisseler",
    price: "178,26",
    change: 1.42,
    currency: "USD",
    open: "175,44",
    high: "179,12",
    low: "174,89",
    volume: "182,4 Mn",
    seed: [36, 39, 38, 43, 47, 45, 51, 56, 53, 59, 62, 67, 65, 72, 78, 83],
  },
  {
    symbol: "BTC",
    name: "Bitcoin",
    category: "Kripto",
    price: "118.420",
    change: 2.18,
    currency: "USD",
    open: "115.808",
    high: "119.104",
    low: "114.930",
    volume: "42,7 Mr",
    seed: [31, 35, 33, 39, 37, 45, 49, 46, 54, 58, 55, 64, 68, 74, 71, 82],
  },
  {
    symbol: "ETH",
    name: "Ethereum",
    category: "Kripto",
    price: "3.742,60",
    change: 1.64,
    currency: "USD",
    open: "3.681,20",
    high: "3.781,90",
    low: "3.645,70",
    volume: "21,3 Mr",
    seed: [38, 36, 41, 45, 43, 49, 52, 50, 56, 61, 58, 65, 69, 67, 73, 79],
  },
  {
    symbol: "XAU",
    name: "Altın",
    category: "Emtialar",
    price: "3.384,72",
    change: 0.27,
    currency: "USD",
    open: "3.371,48",
    high: "3.397,11",
    low: "3.362,05",
    volume: "—",
    seed: [53, 55, 52, 56, 58, 57, 61, 60, 64, 63, 67, 65, 69, 72, 70, 74],
  },
  {
    symbol: "BRENT",
    name: "Brent Petrol",
    category: "Emtialar",
    price: "72,44",
    change: -0.74,
    currency: "USD",
    open: "73,08",
    high: "73,41",
    low: "72,18",
    volume: "—",
    seed: [75, 72, 74, 70, 68, 71, 66, 64, 67, 62, 59, 61, 57, 55, 52, 49],
  },
];

const categories = ["Tümü", "Endeksler", "Hisseler", "Kripto", "Emtialar"];
const timeframes = ["1G", "5G", "1A", "3A", "1Y", "5Y"];

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <span className="brand-focus" />
      <span className="brand-leg" />
    </span>
  );
}

export default function MarketsPage() {
  const [activeSymbol, setActiveSymbol] = useState("SPX");
  const [category, setCategory] = useState("Tümü");
  const [query, setQuery] = useState("");
  const [timeframe, setTimeframe] = useState("1A");

  const active = markets.find((market) => market.symbol === activeSymbol) ?? markets[0];
  const visibleMarkets = markets.filter((market) => {
    const categoryMatches = category === "Tümü" || market.category === category;
    const queryMatches = `${market.symbol} ${market.name}`
      .toLocaleLowerCase("tr")
      .includes(query.toLocaleLowerCase("tr"));
    return categoryMatches && queryMatches;
  });

  const candles = useMemo(
    () =>
      active.seed.map((value, index) => {
        const previous = active.seed[Math.max(0, index - 1)];
        const positive = value >= previous;
        const body = Math.max(7, Math.abs(value - previous) * 2.1);
        return {
          value,
          positive,
          body,
          wick: body + 13 + ((index * 7) % 10),
          volume: 18 + ((index * 19) % 48),
        };
      }),
    [active],
  );

  return (
    <main className="markets-page">
      <header className="market-header">
        <Link className="brand market-brand" href="/" aria-label="EkoRota ana sayfa">
          <BrandMark />
          <span>EkoRota</span>
        </Link>
        <nav aria-label="Piyasalar menüsü">
          <Link className="active" href="/piyasalar">Piyasalar</Link>
          <Link href="/#yatirimci-testi">Yatırımcı Testi</Link>
          <Link href="/#sanctu">Sanctu</Link>
        </nav>
        <div className="demo-badge"><i /> Demo görünüm</div>
      </header>

      <div className="market-workspace">
        <aside className="market-sidebar">
          <div className="market-sidebar-title">
            <div>
              <span>Piyasa keşfi</span>
              <strong>Varlıklar</strong>
            </div>
            <span className="asset-count">{markets.length}</span>
          </div>

          <label className="market-search">
            <span aria-hidden="true">⌕</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Sembol veya varlık ara"
              aria-label="Sembol veya varlık ara"
            />
          </label>

          <div className="market-categories" aria-label="Piyasa kategorileri">
            {categories.map((item) => (
              <button
                className={category === item ? "active" : ""}
                key={item}
                onClick={() => setCategory(item)}
                type="button"
              >
                {item}
              </button>
            ))}
          </div>

          <div className="market-list" role="list">
            <div className="market-list-head">
              <span>Varlık</span>
              <span>Son / %</span>
            </div>
            {visibleMarkets.map((market) => (
              <button
                className={active.symbol === market.symbol ? "market-row active" : "market-row"}
                key={market.symbol}
                onClick={() => setActiveSymbol(market.symbol)}
                type="button"
              >
                <span className="market-symbol">
                  <i>{market.symbol.slice(0, 1)}</i>
                  <span>
                    <strong>{market.symbol}</strong>
                    <small>{market.name}</small>
                  </span>
                </span>
                <span className="market-quote">
                  <strong>{market.price}</strong>
                  <small className={market.change >= 0 ? "positive" : "negative"}>
                    {market.change >= 0 ? "+" : ""}
                    {market.change.toFixed(2)}%
                  </small>
                </span>
              </button>
            ))}
          </div>
        </aside>

        <section className="market-main">
          <div className="market-toolbar">
            <div className="selected-asset">
              <span className="asset-logo">{active.symbol.slice(0, 1)}</span>
              <div>
                <span>{active.name}</span>
                <strong>
                  {active.price} <small>{active.currency}</small>
                </strong>
              </div>
              <span className={active.change >= 0 ? "change-pill positive" : "change-pill negative"}>
                {active.change >= 0 ? "+" : ""}
                {active.change.toFixed(2)}%
              </span>
            </div>
            <dl className="market-stats">
              <div><dt>Açılış</dt><dd>{active.open}</dd></div>
              <div><dt>Yüksek</dt><dd>{active.high}</dd></div>
              <div><dt>Düşük</dt><dd>{active.low}</dd></div>
              <div><dt>Hacim</dt><dd>{active.volume}</dd></div>
            </dl>
          </div>

          <div className="chart-tools">
            <div className="timeframes" aria-label="Grafik zaman aralığı">
              {timeframes.map((item) => (
                <button
                  className={timeframe === item ? "active" : ""}
                  key={item}
                  onClick={() => setTimeframe(item)}
                  type="button"
                >
                  {item}
                </button>
              ))}
            </div>
            <span>Temsili mum grafiği</span>
          </div>

          <div className="demo-chart" aria-label={`${active.name} demo fiyat grafiği`}>
            <div className="chart-watermark">{active.symbol}</div>
            <div className="price-axis" aria-hidden="true">
              <span>{active.high}</span>
              <span>{active.price}</span>
              <span>{active.low}</span>
            </div>
            <div className="candles" aria-hidden="true">
              {candles.map((candle, index) => (
                <div className="candle-slot" key={`${active.symbol}-${index}`}>
                  <span
                    className={candle.positive ? "candle positive" : "candle negative"}
                    style={{
                      height: `${candle.body}px`,
                      bottom: `${Math.max(18, candle.value * 2.8)}px`,
                      ["--wick-height" as string]: `${candle.wick}px`,
                    }}
                  />
                  <span
                    className={candle.positive ? "volume positive" : "volume negative"}
                    style={{ height: `${candle.volume}px` }}
                  />
                </div>
              ))}
            </div>
            <div className="chart-footer">
              <span>09:00</span><span>12:00</span><span>15:00</span><span>18:00</span>
            </div>
          </div>
        </section>

        <aside className="market-insights">
          <div className="insights-heading">
            <span>EkoRota özeti</span>
            <i />
          </div>
          <article className="market-insight-card">
            <small>Demo değerlendirme</small>
            <h2>{active.name} görünümü</h2>
            <p>
              Bu panel, fiyat verisi bağlandığında hareketin bağlamını ve önemli
              değişimleri tarafsız bir dille özetleyecek.
            </p>
          </article>
          <div className="market-signals">
            <div><span>Fiyat hareketi</span><strong>{active.change >= 0 ? "Pozitif" : "Negatif"}</strong></div>
            <div><span>Gün içi oynaklık</span><strong>Orta</strong></div>
            <div><span>Veri durumu</span><strong className="demo-text">Demo</strong></div>
          </div>
          <div className="legal-note">
            <strong>Bilgilendirme</strong>
            <p>
              Bu ekrandaki değerler temsili demo verileridir; gerçek zamanlı
              piyasa verisi veya yatırım tavsiyesi değildir.
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}
