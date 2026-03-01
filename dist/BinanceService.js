import axios from "axios";
export async function fetch24hTicker(symbol) {
    const response = await axios.get(`https://api.binance.com/api/v3/ticker/24hr?symbol=${symbol}`);
    return response.data;
}
//# sourceMappingURL=BinanceService.js.map