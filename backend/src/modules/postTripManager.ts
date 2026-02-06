import { TripFolder, Booking } from "../types";

/**
 * Post-Trip Manager
 * Handles itinerary timeline, alerts, and post-booking operations
 */

export class PostTripManager {
  /**
   * Monitor trip and generate alerts
   * @param booking Booking to monitor
   * @param tripFolder Trip folder with trip data
   * @returns Updated trip folder with alerts
   */
  static monitorTrip(booking: Booking, tripFolder: TripFolder): TripFolder {
    const alerts: {
      id: string;
      type: "flight-delay" | "schedule-change" | "disruption" | "reminder";
      message: string;
      severity: "info" | "warning" | "critical";
      createdAt: Date;
      resolved: boolean;
    }[] = [];

    // Check for flight delays (simulate)
    if (Math.random() > 0.7) {
      alerts.push({
        id: `alert_${Date.now()}`,
        type: "flight-delay",
        message: "Your flight might be delayed. Check airline website for updates.",
        severity: "warning",
        createdAt: new Date(),
        resolved: false,
      });
    }

    // Check for schedule changes
    if (Math.random() > 0.8) {
      alerts.push({
        id: `alert_${Date.now()}`,
        type: "schedule-change",
        message: "Hotel check-in time has changed. Please contact hotel for details.",
        severity: "info",
        createdAt: new Date(),
        resolved: false,
      });
    }

    // Reminders
    const daysUntilTrip = Math.ceil(
      (booking.departureDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
    );
    if (daysUntilTrip === 3) {
      alerts.push({
        id: `alert_${Date.now()}`,
        type: "reminder",
        message: "Your trip starts in 3 days. Check documents and pack your bags!",
        severity: "info",
        createdAt: new Date(),
        resolved: false,
      });
    }

    tripFolder.alerts = alerts;
    return tripFolder;
  }

  /**
   * Handle disruptions (flight delays, cancellations, etc.)
   * @param booking Affected booking
   * @param disruptionType Type of disruption
   * @returns Alternatives and rebooking options
   */
  static handleDisruption(
    booking: Booking,
    disruptionType: "flight-delay" | "flight-cancel" | "hotel-unavailable"
  ): { alternatives: any[]; requiresEscalation: boolean } {
    const alternatives: any[] = [];

    if (disruptionType === "flight-cancel") {
      // Generate alternative flight options
      alternatives.push(
        { flightId: "ALT1", airline: "IndiGo", time: "14:00", price: booking.totalPrice * 0.95 },
        { flightId: "ALT2", airline: "Air India", time: "15:30", price: booking.totalPrice }
      );
    }

    // If automated alternatives not available, escalate to human support
    const requiresEscalation = alternatives.length === 0;

    return { alternatives, requiresEscalation };
  }

  /**
   * Generate pre-trip checklist
   * @param booking Booking
   * @returns Checklist items
   */
  static generatePretripChecklist(booking: Booking): string[] {
    return [
      "Check passport validity (must be 6 months valid)",
      "Download travel insurance documents",
      "Inform bank about travel dates",
      "Check visa requirements for destination",
      "Book local transportation (if needed)",
      "Make hotel reservations confirmation",
      "Pack luggage",
      "Check weather at destination",
      "Create copies of important documents",
      "Charge all devices",
    ];
  }

  /**
   * Generate at-trip checklist
   * @param booking Booking
   * @returns Checklist items
   */
  static generateAttripChecklist(booking: Booking): string[] {
    return [
      "Collect room keys from hotel",
      "Verify hotel VAT invoice",
      "Confirm checkout time",
      "Check all baggage before leaving hotel",
      "Complete any pending activities",
      "Save money for airport transfers",
      "Double-check flight time before airport departure",
      "Arrive at airport 3 hours before departure",
    ];
  }

  /**
   * Generate post-trip checklist
   * @param booking Booking
   * @returns Checklist items
   */
  static generatePosttripChecklist(booking: Booking): string[] {
    return [
      "Submit expense receipts for reimbursement",
      "Complete feedback survey",
      "Request invoice for business use",
      "Check credit card statements for accuracy",
      "Write trip reviews",
      "Share photos safely",
    ];
  }

  /**
   * Escalate to human support
   * @param tripFolderId Trip folder ID
   * @param reason Escalation reason
   */
  static escalateToSupport(tripFolderId: string, reason: string): void {
    // [ESCALATION] Trip ${tripFolderId}: ${reason}
    // TODO: Create support ticket in TBO support system
  }
}
