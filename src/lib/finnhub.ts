const FINNHUB_BASE_URL = "https://finnhub.io/api/v1";

export type FinnhubQuote = {
  c: number;
  d: number;
  dp: number;
  h: number;
  l: number;
  o: number;
  pc: number;
  t: number;
};

export class FinnhubConfigurationError extends Error {
  constructor() {
    super("FINNHUB_API_KEY is not configured.");
    this.name = "FinnhubConfigurationError";
  }
}

export class FinnhubApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = "FinnhubApiError";
  }
}

function getApiKey() {
  const apiKey = process.env.FINNHUB_API_KEY;

  if (!apiKey) {
    throw new FinnhubConfigurationError();
  }

  return apiKey;
}

export async function fetchFinnhub<T>(
  path: string,
  params: Record<string, string>,
): Promise<T> {
  const url = new URL(`${FINNHUB_BASE_URL}/${path.replace(/^\//, "")}`);

  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, value);
  }

  const response = await fetch(url, {
    cache: "no-store",
    headers: {
      Accept: "application/json",
      "X-Finnhub-Token": getApiKey(),
    },
  });

  if (!response.ok) {
    throw new FinnhubApiError(
      `Finnhub request failed with status ${response.status}.`,
      response.status,
    );
  }

  return (await response.json()) as T;
}
