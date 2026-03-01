interface Binance24hTicker {
    symbol: string;
    lastPrice: string;
    priceChangePercent: string;
}
export declare function fetch24hTicker(symbol: string): Promise<Binance24hTicker>;
export {};
//# sourceMappingURL=BinanceService.d.ts.map