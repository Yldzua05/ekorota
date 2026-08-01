import {
  getMarketQuote,
  UnsupportedMarketSymbolError,
} from "@/lib/market-service";
import {
  FinnhubApiError,
  FinnhubConfigurationError,
} from "@/lib/finnhub";

export async function GET(request: Request) {
  const symbol = new URL(request.url).searchParams.get("symbol");

  if (!symbol) {
    return Response.json(
      { error: "The symbol query parameter is required." },
      { status: 400 },
    );
  }

  try {
    const quote = await getMarketQuote(symbol);
    return Response.json(quote);
  } catch (error) {
    if (error instanceof UnsupportedMarketSymbolError) {
      return Response.json(
        { error: "Only AAPL and NVDA are supported." },
        { status: 400 },
      );
    }

    if (error instanceof FinnhubConfigurationError) {
      return Response.json(
        { error: "Market data service is not configured." },
        { status: 500 },
      );
    }

    if (error instanceof FinnhubApiError) {
      return Response.json(
        { error: "Market data provider request failed." },
        { status: 502 },
      );
    }

    return Response.json(
      { error: "Market quote could not be retrieved." },
      { status: 502 },
    );
  }
}
