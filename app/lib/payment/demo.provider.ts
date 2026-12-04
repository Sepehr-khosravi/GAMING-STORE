import type { PaymentProvider, PaymentRequestResult, PaymentVerifyResult } from "./payment.types";

/** Simulated payment gateway for the portfolio demo. No external payment is made. */
export class DemoPaymentProvider implements PaymentProvider {
  async requestPayment(data: { amount: number; callbackUrl: string; description?: string }): Promise<PaymentRequestResult> {
    if (!Number.isFinite(data.amount) || data.amount <= 0) throw new Error("Invalid payment amount");
    const authority = `DEMO-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    const callback = new URL(data.callbackUrl, "http://localhost:3000");
    callback.searchParams.set("Authority", authority);
    callback.searchParams.set("Status", "OK");
    return { authority, paymentUrl: callback.toString() };
  }

  async verifyPayment(data: { authority: string; amount: number }): Promise<PaymentVerifyResult> {
    if (!data.authority.startsWith("DEMO-") || !Number.isFinite(data.amount) || data.amount <= 0) {
      return { success: false, message: "Demo payment could not be verified." };
    }
    return { success: true, referenceId: `DEMO-REF-${Date.now()}` };
  }
}
