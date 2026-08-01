import { fetchFinnhub, type FinnhubQuote } from "@/lib/finnhub";
import {
  fetchCoinGeckoMarkets,
  type CoinGeckoMarket,
} from "@/lib/coingecko";

const SUPPORTED_SYMBOLS = ["AAPL", "NVDA"] as const;
const SUPPORTED_CRYPTO_ASSETS = {
  BTC: { id: "bitcoin", name: "Bitcoin" },
  ETH: { id: "ethereum", name: "Ethereum" },
} as const;

export type SupportedMarketSymbol = (typeof SUPPORTED_SYMBOLS)[number];
export type SupportedCryptoSymbol = keyof typeof SUPPORTED_CRYPTO_ASSETS;

type BaseMarketQuote<TSymbol extends string> = {
  symbol: TSymbol;
  price: number;
};

export type MarketQuote = BaseMarketQuote<SupportedMarketSymbol> & {
  change: number;
  percentChange: number;
  high: number;
  low: number;
  open: number;
  previousClose: number;
};

export type CryptoMarketQuote = BaseMarketQuote<SupportedCryptoSymbol> & {
  name: string;
  change24h: number;
  percentChange24h: number;
  high24h: number;
  low24h: number;
  marketCap: number;
  volume24h: number;
  lastUpdated: string;
};

export class UnsupportedMarketSymbolError extends Error {
  constructor(symbol: string) {
    super(`Unsupported market symbol: ${symbol}`);
    this.name = "UnsupportedMarketSymbolError";
  }
}

export class UnsupportedCryptoSymbolError extends Error {
  constructor(symbol: string) {
    super(`Unsupported crypto symbol: ${symbol}`);
    this.name = "UnsupportedCryptoSymbolError";
  }
}

function parseSupportedSymbol(symbol: string): SupportedMarketSymbol {
  const normalizedSymbol = symbol.trim().toUpperCase();

  if (!SUPPORTED_SYMBOLS.some((item) => item === normalizedSymbol)) {
    throw new UnsupportedMarketSymbolError(normalizedSymbol || symbol);
  }

  return normalizedSymbol as SupportedMarketSymbol;
}

function parseSupportedCryptoSymbol(symbol: string): SupportedCryptoSymbol {
  const normalizedSymbol = symbol.trim().toUpperCase();

  if (!(normalizedSymbol in SUPPORTED_CRYPTO_ASSETS)) {
    throw new UnsupportedCryptoSymbolError(normalizedSymbol || symbol);
  }

  return normalizedSymbol as SupportedCryptoSymbol;
}

function assertValidQuote(quote: FinnhubQuote) {
  const values = [quote.c, quote.d, quote.dp, quote.h, quote.l, quote.o, quote.pc];

  if (!values.every((value) => typeof value === "number" && Number.isFinite(value))) {
    throw new Error("Finnhub returned an invalid quote payload.");
  }
}

function assertValidCryptoMarket(market: CoinGeckoMarket) {
  const values = [
    market.current_price,
    market.price_change_24h,
    market.price_change_percentage_24h,
    market.high_24h,
    market.low_24h,
    market.market_cap,
    market.total_volume,
  ];

  if (!values.every((value) => typeof value === "number" && Number.isFinite(value))) {
    throw new Error("CoinGecko returned an invalid market payload.");
  }

  if (!market.last_updated || Number.isNaN(Date.parse(market.last_updated))) {
    throw new Error("CoinGecko returned an invalid update timestamp.");
  }
}

export async function getMarketQuote(symbol: string): Promise<MarketQuote> {
  const supportedSymbol = parseSupportedSymbol(symbol);
  const quote = await fetchFinnhub<FinnhubQuote>("quote", {
    symbol: supportedSymbol,
  });

  assertValidQuote(quote);

  return {
    symbol: supportedSymbol,
    price: quote.c,
    change: quote.d,
    percentChange: quote.dp,
    high: quote.h,
    low: quote.l,
    open: quote.o,
    previousClose: quote.pc,
  };
}

export async function getCryptoMarketQuote(
  symbol: string,
): Promise<CryptoMarketQuote> {
  const supportedSymbol = parseSupportedCryptoSymbol(symbol);
  const asset = SUPPORTED_CRYPTO_ASSETS[supportedSymbol];
  const markets = await fetchCoinGeckoMarkets([asset.id]);
  const market = markets.find((item) => item.id === asset.id);

  if (!market) {
    throw new Error(`CoinGecko did not return data for ${asset.id}.`);
  }

  assertValidCryptoMarket(market);

  return {
    symbol: supportedSymbol,
    name: asset.name,
    price: market.current_price as number,
    change24h: market.price_change_24h as number,
    percentChange24h: market.price_change_percentage_24h as number,
    high24h: market.high_24h as number,
    low24h: market.low_24h as number,
    marketCap: market.market_cap as number,
    volume24h: market.total_volume as number,
    lastUpdated: market.last_updated as string,
  };
}
