import { Express, Request, Response } from "express";
import { IntentExtractor } from "../modules/intentExtractor";
import { BundleGenerator } from "../modules/bundleGenerator";
import { BundleCustomizer } from "../modules/bundleCustomizer";
import { QuoteEngine } from "../modules/quoteEngine";
import { BookingEngine } from "../modules/bookingEngine";
import { PostTripManager } from "../modules/postTripManager";

export function setupRoutes(app: Express) {
  /**
   * Intent Extraction API
   */
  app.post("/api/intents/extract", (req: Request, res: Response) => {
    const { query } = req.body;
    const intent = IntentExtractor.parseQuery(query);
    res.json({ success: true, data: intent });
  });

  /**
   * Bundle Generation API
   */
  app.post("/api/bundles/generate", (req: Request, res: Response) => {
    const { intent } = req.body;
    const bundles = BundleGenerator.generateBundles(intent);
    res.json({ success: true, data: bundles });
  });

  /**
   * Bundle Customization API
   */
  app.put("/api/bundles/:bundleId/customize", (req: Request, res: Response) => {
    const { bundleId } = req.params;
    const { bundle, changes } = req.body;
    const customization = BundleCustomizer.customizeBundle(bundle, changes);
    res.json({ success: true, data: customization });
  });

  /**
   * Quote Generation API
   */
  app.post("/api/quotes/generate", (req: Request, res: Response) => {
    const { bundle, context } = req.body;
    const quote = QuoteEngine.generateQuote(bundle, context);
    res.json({ success: true, data: quote });
  });

  /**
   * Quote PDF Export
   */
  app.post("/api/quotes/:quoteId/pdf", (req: Request, res: Response) => {
    const { quoteId } = req.params;
    const { quote } = req.body;
    // Generate PDF and return path
    const pdfPath = `/tmp/quote_${quoteId}.pdf`;
    // QuoteEngine.generatePDF(quote, pdfPath);
    res.json({ success: true, data: { pdfPath } });
  });

  /**
   * Booking Confirmation API
   */
  app.post("/api/bookings/confirm", (req: Request, res: Response) => {
    const { quote, travelers } = req.body;
    const booking = BookingEngine.confirmBooking(quote, travelers);
    const tripFolder = BookingEngine.createTripFolder(booking);
    res.json({ success: true, data: { booking, tripFolder } });
  });

  /**
   * Live Price Check
   */
  app.post("/api/bookings/price-check", (req: Request, res: Response) => {
    const { quoteId } = req.body;
    // In real scenario, call TBO inventory API
    res.json({ success: true, data: { stable: true, priceAdjustment: 0 } });
  });

  /**
   * Trip Folder / Post-Trip Management
   */
  app.get("/api/trips/:bookingId/folder", (req: Request, res: Response) => {
    const { bookingId } = req.params;
    // TODO: Retrieve from database
    const tripFolder = {
      bookingId,
      alerts: [],
      checklists: { pretrip: [], attrip: [], posttrip: [] },
      documents: [],
    };
    res.json({ success: true, data: tripFolder });
  });

  /**
   * Monitor Trip & Generate Alerts
   */
  app.post("/api/trips/:bookingId/monitor", (req: Request, res: Response) => {
    const { bookingId } = req.params;
    const { booking, tripFolder } = req.body;
    const updatedTripFolder = PostTripManager.monitorTrip(booking, tripFolder);
    res.json({ success: true, data: updatedTripFolder });
  });

  /**
   * Handle Trip Disruption
   */
  app.post("/api/trips/:bookingId/handle-disruption", (req: Request, res: Response) => {
    const { bookingId } = req.params;
    const { disruptionType, booking } = req.body;
    const result = PostTripManager.handleDisruption(booking, disruptionType);
    res.json({ success: true, data: result });
  });
}
