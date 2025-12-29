export type Unit = 'gram' | 'ounce';
export type Currency = 'USD' | 'INR';

export interface MetalPrices {
  gold: {
    price: number;
    change: number;
  };
  silver: {
    price: number;
    change: number;
  };
  timestamp: string;
}

export interface HistoricalDataPoint {
  date: string;
  gold: number;
  silver: number;
}

export interface PriceAlert {
  metal: 'gold' | 'silver';
  type: 'above' | 'below';
  value: number;
}
