/** Demo-only OTP provider. Use the fixed code 123456 in this sample project. */
const DEMO_OTP = "123456";
const codes = new Map<string, { code: string; expiresAt: number; attempts: number }>();
const lastSent = new Map<string, number>();

export async function createOtp(phoneNumber: string, purpose: "register" | "login") {
  const key = `${purpose}:${phoneNumber.trim()}`;
  const previous = lastSent.get(key) || 0;
  if (Date.now() - previous < 1000) return { success: false, reason: "OTP_RATE_LIMITED", retryAfterSeconds: 1 };
  lastSent.set(key, Date.now());
  codes.set(key, { code: DEMO_OTP, expiresAt: Date.now() + 5 * 60 * 1000, attempts: 0 });
  console.info(`[DEMO MODE] OTP for ${phoneNumber}: ${DEMO_OTP}`);
  return { success: true, expiresIn: 300 };
}

export async function verifyOtp(phoneNumber: string, code: string, purpose: "register" | "login") {
  const key = `${purpose}:${phoneNumber.trim()}`;
  const record = codes.get(key);
  if (!record || record.expiresAt < Date.now()) return { success: false, reason: "OTP_NOT_FOUND" };
  record.attempts += 1;
  if (record.attempts > 5) return { success: false, reason: "TOO_MANY_ATTEMPTS" };
  if (code.trim() !== record.code) return { success: false, reason: "INVALID_OTP" };
  codes.delete(key);
  return { success: true };
}
