import { TravelIntent } from "../types";

/**
 * Intent Extraction Engine
 * Parses natural language queries into structured travel intent
 */

export class IntentExtractor {
  /**
   * Parse natural language input into structured intent
   * @param query Natural language query (e.g., "Goa, 5 nights, 2 adults + 1 child...")
   * @returns Structured TravelIntent object
   */
  static parseQuery(query: string): TravelIntent {
    // TODO: Integrate with OpenAI/LLM for advanced NLP
    // For MVP, use regex-based extraction
    const intent: TravelIntent = {
      id: `intent_${Date.now()}`,
      destination: this.extractDestination(query),
      startDate: this.extractDates(query).startDate,
      endDate: this.extractDates(query).endDate,
      nights: this.extractNights(query),
      travelers: this.extractTravelers(query),
      budget: this.extractBudget(query),
      preferences: this.extractPreferences(query),
      constraints: this.extractConstraints(query),
      flexibilityFlags: {
        flexibleDates: query.toLowerCase().includes("flexible"),
        flexibleDestination: false,
        flexibleBudget: false,
      },
    };
    return intent;
  }

  private static extractDestination(query: string): string {
    // Simple extraction - can be enhanced with geocoding
    const destinations = ["goa", "delhi", "mumbai", "bali", "bangkok", "paris", "dubai"];
    for (const dest of destinations) {
      if (query.toLowerCase().includes(dest)) {
        return dest.charAt(0).toUpperCase() + dest.slice(1);
      }
    }
    return "Unknown";
  }

  private static extractDates(query: string): { startDate: Date; endDate: Date } {
    // Extract month-year or date ranges
    // For MVP, assume next specified month
    const monthMap: { [key: string]: number } = {
      january: 0, february: 1, march: 2, april: 3, june: 5,
      july: 6, august: 7, september: 8, october: 9, november: 10, december: 11,
      jan: 0, feb: 1, mar: 2, apr: 3, jun: 5,
      jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11,
      may: 4, // Single entry for May
    };

    let month = new Date().getMonth();
    for (const [key, val] of Object.entries(monthMap)) {
      if (query.toLowerCase().includes(key)) {
        month = val;
        break;
      }
    }

    const year = new Date().getFullYear();
    const startDate = new Date(year, month, 1);
    if (startDate < new Date()) {
      startDate.setFullYear(year + 1);
    }
    const endDate = new Date(startDate);
    endDate.setDate(endDate.getDate() + this.extractNights(query));

    return { startDate, endDate };
  }

  private static extractNights(query: string): number {
    const nightsMatch = query.match(/(\d+)\s*nights?/i);
    return nightsMatch ? parseInt(nightsMatch[1], 10) : 5;
  }

  private static extractTravelers(query: string): any {
    const adultsMatch = query.match(/(\d+)\s*adults?/i);
    const childrenMatch = query.match(/(\d+)\s*children?|(\d+)\s*child/i);
    const infantsMatch = query.match(/(\d+)\s*infants?/i);

    return {
      adults: adultsMatch ? parseInt(adultsMatch[1], 10) : 2,
      children: childrenMatch ? parseInt(childrenMatch[1] || childrenMatch[2], 10) : 0,
      infants: infantsMatch ? parseInt(infantsMatch[1], 10) : 0,
      seniors: 0,
    };
  }

  private static extractBudget(query: string): any {
    const budgetMatch = query.match(/(?:budget|₹|usd\s|buget)\s*([\d,]+)/i);
    const amount = budgetMatch ? parseInt(budgetMatch[1].replace(/,/g, ""), 10) : 60000;
    return {
      currency: query.includes("₹") ? "INR" : "USD",
      total: amount,
    };
  }

  private static extractPreferences(query: string): any {
    const vibes = ["beach", "mountain", "city", "adventure", "luxury", "budget"];
    const activities = ["sightseeing", "water-sports", "hiking", "cultural", "relaxation"];

    const matchedVibes = vibes.filter((v) => query.toLowerCase().includes(v));
    const matchedActivities = activities.filter((a) => query.toLowerCase().includes(a));

    return {
      vibe: matchedVibes,
      activities: matchedActivities,
      accommodation: ["hotel", "resort", "villa"].filter((a) => query.toLowerCase().includes(a)),
      pace: query.toLowerCase().includes("relaxed") ? "relaxed" : "moderate",
    };
  }

  private static extractConstraints(query: string): string[] {
    return [];
  }
}
