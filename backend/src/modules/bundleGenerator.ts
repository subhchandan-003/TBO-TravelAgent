import { TravelIntent, TravelBundle, FlightSegment, HotelSegment, ActivitySegment, TransferSegment } from "../types";

/**
 * Bundle Generator Engine
 * Creates 3-5 dynamic travel package bundles from a travel intent
 */

export class BundleGenerator {
  /**
   * Generate multiple bundle options from intent
   * @param intent Travel intent from user
   * @returns Array of 3-5 bundled packages
   */
  static generateBundles(intent: TravelIntent): TravelBundle[] {
    const bundles: TravelBundle[] = [];

    // Generate 3-5 variations (budget, mid-range, premium, luxury, adventure)
    const bundleTypes = [
      { name: "Budget Explorer", tier: "budget", confidence: 75 },
      { name: "Smart Getaway", tier: "mid-range", confidence: 85 },
      { name: "Premium Experience", tier: "premium", confidence: 80 },
      { name: "Luxury Escape", tier: "luxury", confidence: 70 },
    ];

    for (const bundleType of bundleTypes) {
      const bundle: TravelBundle = {
        id: `bundle_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        intentId: intent.id,
        name: bundleType.name,
        description: this.generateDescription(intent, bundleType.tier),
        flights: this.generateFlights(intent, bundleType.tier),
        hotels: this.generateHotels(intent, bundleType.tier),
        transfers: this.generateTransfers(intent, bundleType.tier),
        activities: this.generateActivities(intent, bundleType.tier),
        pricing: {} as any,
        confidence: bundleType.confidence,
        explainability: this.generateExplainability(intent, bundleType.name, bundleType.tier),
        createdAt: new Date(),
        lastModified: new Date(),
      };

      // Calculate pricing
      bundle.pricing = this.calculatePricing(bundle);

      bundles.push(bundle);
    }

    return bundles;
  }

  private static generateFlights(intent: TravelIntent, tier: string): FlightSegment[] {
    const basePrice = tier === "budget" ? 4000 : tier === "mid-range" ? 6000 : tier === "premium" ? 8000 : 12000;
    
    return [
      {
        id: `flight_${Math.random().toString(36).substr(2, 9)}`,
        from: "DEL", // Assuming departure from Delhi
        to: intent.destination.substring(0, 3).toUpperCase(),
        departure: intent.startDate,
        arrival: new Date(intent.startDate.getTime() + 4 * 3600000), // +4 hours
        airline: this.getRandomAirline(),
        flightNumber: `AI${Math.floor(Math.random() * 9000) + 100}`,
        duration: 240, // minutes
        stops: tier === "budget" ? 1 : 0,
        cabin: tier === "luxury" ? "business" : "economy",
        price: basePrice,
        tax: basePrice * 0.18,
      },
      {
        id: `flight_${Math.random().toString(36).substr(2, 9)}`,
        from: intent.destination.substring(0, 3).toUpperCase(),
        to: "DEL",
        departure: intent.endDate,
        arrival: new Date(intent.endDate.getTime() + 4 * 3600000),
        airline: this.getRandomAirline(),
        flightNumber: `AI${Math.floor(Math.random() * 9000) + 100}`,
        duration: 240,
        stops: tier === "budget" ? 1 : 0,
        cabin: tier === "luxury" ? "business" : "economy",
        price: basePrice,
        tax: basePrice * 0.18,
      },
    ];
  }

  private static generateHotels(intent: TravelIntent, tier: string): HotelSegment[] {
    const basePrice = tier === "budget" ? 3000 : tier === "mid-range" ? 6000 : tier === "premium" ? 12000 : 25000;
    
    return [
      {
        id: `hotel_${Math.random().toString(36).substr(2, 9)}`,
        name: this.getRandomHotels()[0],
        destination: intent.destination,
        checkIn: intent.startDate,
        checkOut: intent.endDate,
        nights: intent.nights,
        category: tier as "budget" | "mid-range" | "premium" | "luxury",
        rooms: [
          {
            room: `${intent.travelers.adults} adults${intent.travelers.children > 0 ? ` + ${intent.travelers.children} children` : ""}`,
            adults: intent.travelers.adults,
            children: intent.travelers.children,
          },
        ],
        price: basePrice * intent.nights,
        tax: basePrice * intent.nights * 0.18,
        amenities: this.getAmenities(tier),
        rating: 4.0 + Math.random() * 1,
      },
    ];
  }

  private static generateTransfers(intent: TravelIntent, tier: string): TransferSegment[] {
    const basePrice = tier === "budget" ? 500 : tier === "mid-range" ? 1000 : 2000;
    
    return [
      {
        id: `transfer_${Math.random().toString(36).substr(2, 9)}`,
        from: `${intent.destination} Airport`,
        to: "Hotel",
        type: "airport-hotel",
        vehicle: tier === "luxury" ? "Premium SUV" : "Standard AC Cab",
        date: intent.startDate,
        time: "10:00 AM",
        price: basePrice,
        capacity: 5,
      },
      {
        id: `transfer_${Math.random().toString(36).substr(2, 9)}`,
        from: "Hotel",
        to: `${intent.destination} Airport`,
        type: "hotel-airport",
        vehicle: tier === "luxury" ? "Premium SUV" : "Standard AC Cab",
        date: intent.endDate,
        time: "3:00 PM",
        price: basePrice,
        capacity: 5,
      },
    ];
  }

  private static generateActivities(intent: TravelIntent, tier: string): ActivitySegment[] {
    const activities: ActivitySegment[] = [];
    const basePrice = tier === "budget" ? 500 : tier === "mid-range" ? 1500 : 3000;

    const activityNames = ["Beach Sunset Tour", "Local Sightseeing", "Water Sports", "Cultural Walk", "Adventure Trek"];
    const selectedActivities = activityNames.slice(0, 2);

    for (const activity of selectedActivities) {
      activities.push({
        id: `activity_${Math.random().toString(36).substr(2, 9)}`,
        name: activity,
        destination: intent.destination,
        category: intent.preferences?.vibe?.[0] || "sightseeing",
        date: new Date(intent.startDate.getTime() + 86400000), // +1 day
        duration: 4,
        price: basePrice * intent.travelers.adults,
        includes: ["Guide", "Transport", "Meals"],
        maxParticipants: 20,
      });
    }

    return activities;
  }

  private static calculatePricing(bundle: TravelBundle): any {
    let flightTotal = 0,
      hotelTotal = 0,
      transferTotal = 0,
      activityTotal = 0;

    for (const flight of bundle.flights) {
      flightTotal += (flight.price + flight.tax);
    }
    for (const hotel of bundle.hotels) {
      hotelTotal += (hotel.price + hotel.tax);
    }
    for (const transfer of bundle.transfers) {
      transferTotal += transfer.price;
    }
    for (const activity of bundle.activities) {
      activityTotal += activity.price;
    }

    const subtotal = flightTotal + hotelTotal + transferTotal + activityTotal;
    const taxes = subtotal * 0.05; // Additional taxes
    const total = subtotal + taxes;

    return {
      subtotal,
      taxes,
      total: Math.round(total),
      breakdown: {
        flights: Math.round(flightTotal),
        hotels: Math.round(hotelTotal),
        transfers: Math.round(transferTotal),
        activities: Math.round(activityTotal),
      },
    };
  }

  private static generateDescription(intent: TravelIntent, tier: string): string {
    return `${tier.charAt(0).toUpperCase() + tier.slice(1)} package to ${intent.destination} for ${intent.nights} nights, ${intent.travelers.adults} adults${intent.travelers.children > 0 ? ` + ${intent.travelers.children} children` : ""}`;
  }

  private static generateExplainability(intent: TravelIntent, bundleName: string, tier: string): string {
    return `${bundleName} is matched for your ${intent.nights}-night trip to ${intent.destination}. Features ${tier} accommodation with good balance of comfort and value. Includes flights, transfers, and selected activities matching your ${intent.preferences?.vibe?.join(", ") || "travel"} preferences.`;
  }

  private static getRandomAirline(): string {
    const airlines = ["Air India", "IndiGo", "Vistara", "SpiceJet", "GoAir"];
    return airlines[Math.floor(Math.random() * airlines.length)];
  }

  private static getRandomHotels(): string[] {
    return ["Sunset Resort", "Beach Palace", "Mountain Retreat", "City Center Hotel", "Luxury Villa"];
  }

  private static getAmenities(tier: string): string[] {
    const baseAmenities = ["WiFi", "AC", "Parking"];
    const tierAmenities: { [key: string]: string[] } = {
      budget: baseAmenities,
      "mid-range": [...baseAmenities, "Pool", "Restaurant"],
      premium: [...baseAmenities, "Pool", "Restaurant", "Gym", "Spa"],
      luxury: [...baseAmenities, "Pool", "Restaurant", "Gym", "Spa", "Concierge", "Fine Dining"],
    };
    return tierAmenities[tier] || baseAmenities;
  }
}
