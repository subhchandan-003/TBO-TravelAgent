import { TravelBundle, TravelQuote, QuoteContext } from "../types";

/**
 * Quote Engine
 * Generates client-friendly quotes with markups and policy highlights
 */

export class QuoteEngine {
  /**
   * Generate a quote from a bundle
   * @param bundle Travel bundle
   * @param context Quote context (agent markup, client info, etc.)
   * @returns Generated quote
   */
  static generateQuote(bundle: TravelBundle, context: QuoteContext): TravelQuote {
    const agentMarkupAmount = (bundle.pricing.total * context.agentMarkup) / 100;
    const finalPrice = bundle.pricing.total + agentMarkupAmount;

    const quote: TravelQuote = {
      id: `quote_${Date.now()}`,
      quoteNumber: this.generateQuoteNumber(),
      context,
      bundle,
      agentMarkup: {
        percentage: context.agentMarkup,
        amount: Math.round(agentMarkupAmount),
      },
      finalPrice: Math.round(finalPrice),
      inclusions: this.getInclusions(bundle),
      exclusions: this.getExclusions(),
      cancellationPolicy: "Free cancellation up to 30 days before departure. 50% refund 15-30 days before. No refund within 15 days.",
      paymentTerms: "50% advance, balance 10 days before departure",
      status: "draft",
      createdAt: new Date(),
      validUntil: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // Valid for 7 days
    };

    return quote;
  }

  /**
   * Generate PDF for quote
   * @param quote Quote object
   * @param outputPath File path to save PDF
   */
  static generatePDF(quote: TravelQuote, outputPath: string): string {
    // TODO: Implement PDF generation using pdfkit
    // For MVP, return placeholder path
    return outputPath;
  }

  /**
   * Share quote with client (returns sharable link/URL)
   * @param quote Quote to share
   */
  static generateShareableLink(quote: TravelQuote): string {
    // TODO: Generate secure token and store in database
    return `https://travelagent.tbo.com/quotes/${quote.id}/view?token=xyz123`;
  }

  /**
   * Update quote status
   * @param quote Quote to update
   * @param newStatus New status
   */
  static updateStatus(quote: TravelQuote, newStatus: "draft" | "sent" | "approved" | "rejected" | "booked"): TravelQuote {
    quote.status = newStatus;
    return quote;
  }

  private static generateQuoteNumber(): string {
    return `QT${Date.now()}`.substring(0, 12);
  }

  private static getInclusions(bundle: TravelBundle): string[] {
    return [
      `Round-trip flights (${bundle.flights.length} segments)`,
      `${bundle.hotels[0]?.nights || 0} nights accommodation`,
      `Airport transfers`,
      `${bundle.activities.length} sightseeing activities`,
      `24/7 customer support`,
      "Travel itinerary and documents",
    ];
  }

  private static getExclusions(): string[] {
    return [
      "Travel insurance",
      "Personal expenses (meals, shopping, tips)",
      "Visa fees",
      "Domestic transfers not mentioned",
      "Optional activities and upgrades",
    ];
  }
}
