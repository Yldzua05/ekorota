import { CoinGeckoApiError } from "@/lib/coingecko";
import {
  getCryptoMarketQuote,
  UnsupportedCryptoSymbolError,
} from "@/lib/market-service";

export async function GET(request: Request) {
  const symbol = new URL(request.url).searchParams.get("symbol");

  if (!symbol) {
    return Response.json(
      { error: "The symbol query parameter is required." },
      { status: 400 },
    );
  }

  try {
    const quote = await getCryptoMarketQuote(symbol);
    return Response.json(quote);
  } catch (error) {
    if (error instanceof UnsupportedCryptoSymbolError) {
      return Response.json(
        { error: "Only BTC and ETH are supported." },
        { status: 400 },
      );
    }

    if (error instanceof CoinGeckoApiError) {
      return Response.json(
        { error: "Crypto market data provider request failed." },
        { status: 502 },
      );
    }

    return Response.json(
      { error: "Crypto market data could not be retrieved." },
      { status: 502 },
    );
  }
}
