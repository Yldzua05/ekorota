import "server-only";

const COINGECKO_BASE_URL = "https://api.coingecko.com/api/v3";

export type CoinGeckoMarket = {
  id: string;
  symbol: string;
  name: string;
  current_price: number | null;
  price_change_24h: number | null;
  price_change_percentage_24h: number | null;
  high_24h: number | null;
  low_24h: number | null;
  market_cap: number | null;
  total_volume: number | null;
  last_updated: string | null;
};

export class CoinGeckoApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = "CoinGeckoApiError";
  }
}

export async function fetchCoinGeckoMarkets(
  ids: string[],
): Promise<CoinGeckoMarket[]> {
  const url = new URL(`${COINGECKO_BASE_URL}/coins/markets`);
  url.searchParams.set("vs_currency", "usd");
  url.searchParams.set("ids", ids.join(","));
  url.searchParams.set("sparkline", "false");

  const response = await fetch(url, {
    headers: {
      Accept: "application/json",
    },
    next: {
      revalidate: 30,
    },
  });

  if (!response.ok) {
    throw new CoinGeckoApiError(
      `CoinGecko request failed with status ${response.status}.`,
      response.status,
    );
  }

  const payload: unknown = await response.json();

  if (!Array.isArray(payload)) {
    throw new CoinGeckoApiError("CoinGecko returned an invalid payload.", 502);
  }

  return payload as CoinGeckoMarket[];
}
