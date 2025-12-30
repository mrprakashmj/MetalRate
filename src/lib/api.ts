'use server';

import type { HistoricalDataPoint } from './types';
import { USD_TO_INR } from './constants';
import dummyPrices from './dummy-prices.json';

// This function simulates fetching real-time prices and uses the AI flow to parse them.
export const fetchMetalPrices = async () => {
    try {
        // Using local dummy data instead of a simulated API call
        return {
            gold: dummyPrices.gold,
            silver: dummyPrices.silver,
            timestamp: dummyPrices.timestamp
        };
    } catch (error) {
        console.error("Failed to fetch or convert metal prices:", error);
        throw new Error("Could not fetch prices.");
    }
};

// This function generates a static set of historical data for charts
export const getHistoricalData = async (): Promise<HistoricalDataPoint[]> => {
  return new Promise((resolve) => {
    const data: HistoricalDataPoint[] = [];
    let goldPrice = 2100 * USD_TO_INR;
    let silverPrice = 24 * USD_TO_INR;
    const today = new Date();

    for (let i = 29; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      
      // Add some noise to simulate price fluctuations
      goldPrice += (Math.random() - 0.48) * 25 * USD_TO_INR;
      silverPrice += (Math.random() - 0.48) * 0.75 * USD_TO_INR;

      data.push({
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        gold: parseFloat(goldPrice.toFixed(2)),
        silver: parseFloat(silverPrice.toFixed(2)),
      });
    }
    resolve(data);
  });
};
