import { z } from "zod";
export declare function getCurrentPrice(args: any): Promise<{
    content: {
        type: string;
        text: string;
    }[];
}>;
export declare function get24hPriceChangePercent(args: any): Promise<{
    content: {
        type: string;
        text: string;
    }[];
}>;
export declare function getTools(): {
    name: string;
    description: string;
    inputSchema: z.ZodObject<{
        symbol: z.ZodString;
    }, z.core.$strip>;
}[];
//# sourceMappingURL=BinanceTools.d.ts.map