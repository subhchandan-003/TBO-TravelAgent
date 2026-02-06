import { TravelBundle, BundleCustomization } from "../types";

/**
 * Bundle Customizer
 * Allows agents to modify bundles with instant recalculation
 */

export class BundleCustomizer {
  /**
   * Customize a bundle and recalculate pricing
   * @param bundle Original bundle
   * @param changes Customization changes
   * @returns Modified bundle with updated pricing
   */
  static customizeBundle(bundle: TravelBundle, changes: any): BundleCustomization {
    const modifiedBundle = JSON.parse(JSON.stringify(bundle)); // Deep copy

    // Apply changes
    if (changes.swapFlight) {
      // TODO: Fetch flight from TBO inventory and swap
      // Swapping flight ${changes.swapFlight}
    }

    if (changes.swapHotel) {
      // TODO: Fetch hotel from TBO inventory and swap
      // Swapping hotel ${changes.swapHotel}
    }

    if (changes.addActivity && changes.addActivity.length > 0) {
      // TODO: Add activities from inventory
      // Adding activities: ${changes.addActivity.join(",")}
    }

    if (changes.removeActivity && changes.removeActivity.length > 0) {
      modifiedBundle.activities = modifiedBundle.activities.filter(
        (a: any) => !changes.removeActivity.includes(a.id)
      );
    }

    // Recalculate pricing
    modifiedBundle.pricing = this.recalculatePricing(modifiedBundle);
    modifiedBundle.lastModified = new Date();

    return {
      bundleId: bundle.id,
      changes,
      recalculatedBundle: modifiedBundle,
    };
  }

  /**
   * Lock specific items to keep them unchanged during optimization
   * @param bundle Bundle to lock items in
   * @param itemIds Array of item IDs to lock
   */
  static lockItems(bundle: TravelBundle, itemIds: string[]): void {
    // Mark items as locked in bundle (prevents modification in future customizations)
    // Locked items: ${itemIds.join(",")}
  }

  /**
   * Optimize bundle within constraints
   * @param bundle Bundle to optimize
   * @param constraints Optimization constraints (e.g., "minimize cost", "maximize comfort")
   */
  static optimizeBundle(bundle: TravelBundle, constraints: string[]): TravelBundle {
    // TODO: Implement optimization logic based on constraints
    // Can swap flights, hotels, activities to meet constraints
    return bundle;
  }

  private static recalculatePricing(bundle: TravelBundle): any {
    let flightTotal = 0,
      hotelTotal = 0,
      transferTotal = 0,
      activityTotal = 0;

    for (const flight of bundle.flights) {
      flightTotal += flight.price + flight.tax;
    }
    for (const hotel of bundle.hotels) {
      hotelTotal += hotel.price + hotel.tax;
    }
    for (const transfer of bundle.transfers) {
      transferTotal += transfer.price;
    }
    for (const activity of bundle.activities) {
      activityTotal += activity.price;
    }

    const subtotal = flightTotal + hotelTotal + transferTotal + activityTotal;
    const taxes = subtotal * 0.05;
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
}
