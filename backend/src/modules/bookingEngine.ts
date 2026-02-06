import { Booking, TravelerDetails, TravelQuote } from "../types";

/**
 * Booking Engine
 * Manages booking confirmation, ticketing, and document generation
 */

export class BookingEngine {
  /**
   * Confirm a booking from an approved quote
   * @param quote Approved quote
   * @param travelers Traveler details for booking
   * @returns Confirmed booking with reference number
   */
  static confirmBooking(quote: TravelQuote, travelers: TravelerDetails[]): Booking {
    const booking: Booking = {
      id: `booking_${Date.now()}`,
      bookingReference: this.generateBookingRef(),
      quoteId: quote.id,
      bundleId: quote.bundle.id,
      status: "confirmed",
      travelers,
      totalPrice: quote.finalPrice,
      paidAmount: (quote.finalPrice * 0.5), // 50% advance
      remainingAmount: (quote.finalPrice * 0.5),
      paymentStatus: "partial",
      bookingDate: new Date(),
      departureDate: quote.bundle.flights[0]?.departure || new Date(),
      returnDate: quote.bundle.flights[quote.bundle.flights.length - 1]?.arrival || new Date(),
      documents: {},
    };

    return booking;
  }

  /**
   * Process live price check before final booking
   * @param quoteId Quote ID to verify
   * @returns True if price is stable and can proceed
   */
  static async performLivePriceCheck(quoteId: string): Promise<boolean> {
    // TODO: Call TBO live inventory API to verify prices
    // Returns true if prices match or are lower
    return true;
  }

  /**
   * Issue PNR, tickets, and vouchers
   * @param booking Confirmed booking
   * @returns Booking with issued documents
   */
  static issueDocuments(booking: Booking): Booking {
    booking.documents = {
      pnr: `PNR${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      eTickets: [
        `ETICKET${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
        `ETICKET${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      ],
      hotelVouchers: [
        `HTL${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      ],
      transferVouchers: [
        `TRF${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
        `TRF${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      ],
      insuranceCertificate: `INS${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
    };

    booking.status = "confirmed";
    return booking;
  }

  /**
   * Create trip folder organizing all documents
   * @param booking Confirmed booking with documents
   * @returns Trip folder with organized documents and itinerary
   */
  static createTripFolder(booking: Booking) {
    return {
      bookingId: booking.id,
      bookingReference: booking.bookingReference,
      documents: [
        { name: "PNR", url: `/documents/${booking.documents.pnr}`, type: "pnr" },
        ...booking.documents.eTickets!.map((t) => ({ name: "E-Ticket", url: `/documents/${t}`, type: "eticket" })),
        ...booking.documents.hotelVouchers!.map((h) => ({ name: "Hotel Voucher", url: `/documents/${h}`, type: "voucher" })),
        ...booking.documents.transferVouchers!.map((t) => ({ name: "Transfer Voucher", url: `/documents/${t}`, type: "voucher" })),
      ],
      itinerary: [
        { type: "flight", time: booking.departureDate, title: "Departure Flight", confirmationNumber: booking.documents.pnr },
        { type: "hotel-checkin", time: booking.departureDate, title: "Hotel Check-in" },
        { type: "hotel-checkout", time: booking.returnDate, title: "Hotel Check-out" },
        { type: "flight", time: booking.returnDate, title: "Return Flight", confirmationNumber: booking.documents.pnr },
      ],
      status: "active",
    };
  }

  /**
   * Process payment
   * @param booking Booking to process payment
   * @param amount Amount to pay
   * @returns Updated booking
   */
  static processPayment(booking: Booking, amount: number): Booking {
    booking.paidAmount += amount;
    if (booking.paidAmount >= booking.totalPrice) {
      booking.paymentStatus = "completed";
      booking.remainingAmount = 0;
    }
    return booking;
  }

  /**
   * Cancel booking
   * @param booking Booking to cancel
   * @param reason Cancellation reason
   * @returns Cancelled booking with refund info
   */
  static cancelBooking(booking: Booking, reason: string): Booking {
    booking.status = "cancelled";
    // TODO: Calculate refund based on policy
    return booking;
  }

  private static generateBookingRef(): string {
    return `BKG${Date.now()}`.substring(0, 12);
  }
}
