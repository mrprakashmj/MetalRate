'use server';

import { convertApiResponse } from '@/ai/flows/convert-api-response';
import type { HistoricalDataPoint } from './types';
import { USD_TO_INR } from './constants';

// This function simulates fetching real-time prices and uses the AI flow to parse them.
export const fetchMetalPrices = async () => {
    // Generate slightly randomized prices for a dynamic feel, based in INR
    const newGoldPrice = (2345.67 + (Math.random() - 0.5) * 20) * USD_TO_INR;
    const newSilverPrice = (28.12 + (Math.random() - 0.5) * 1) * USD_TO_INR;

    // Simulate a raw JSON response from a third-party API with INR prices
    const mockApiResponse = JSON.stringify({
        "timestamp": new Date().toISOString(),
        "prices": {
          "gold_inr_oz": newGoldPrice,
          "silver_inr_oz": newSilverPrice
        },
        "source": "simulated-financial-data-provider-inr"
    });

    try {
        // Use the Genkit AI flow to convert the raw response into a structured object
        const convertedData = await convertApiResponse({ apiResponse: mockApiResponse });
        
        return {
            gold: convertedData.goldPrice,
            silver: convertedData.silverPrice,
            timestamp: convertedData.timestamp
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
