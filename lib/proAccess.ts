export const PRO_STORAGE_KEY = "resitvibe_pro_unlocked";

const FALLBACK_KOFI_URL = "https://ko-fi.com/resitvibe";
const SHA256_HEX_PATTERN = /^[a-f0-9]{64}$/;

export interface ProVerifyResult {
  ok: boolean;
  reason?: "empty" | "not-configured" | "crypto-unavailable" | "invalid";
  message: string;
}

export function getKofiUrl(): string {
  const configured = (process.env.NEXT_PUBLIC_KOFI_URL ?? "").trim();
  if (!configured) return FALLBACK_KOFI_URL;
  try {
    const parsed = new URL(configured);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.toString();
    }
    return FALLBACK_KOFI_URL;
  } catch {
    return FALLBACK_KOFI_URL;
  }
}

export function isProUnlocked(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(PRO_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

export function setProUnlocked(unlocked: boolean): void {
  if (typeof window === "undefined") return;
  try {
    if (unlocked) {
      window.localStorage.setItem(PRO_STORAGE_KEY, "1");
    } else {
      window.localStorage.removeItem(PRO_STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors in restricted private WebViews
  }
}

export async function sha256Hex(value: string): Promise<string> {
  const encoded = new TextEncoder().encode(value);
  const digestBuffer = await crypto.subtle.digest("SHA-256", encoded);
  return Array.from(new Uint8Array(digestBuffer))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

export async function verifyAndUnlockProCode(
  rawCode: string
): Promise<ProVerifyResult> {
  const normalizedCode = rawCode.trim().toUpperCase();
  if (!normalizedCode) {
    return {
      ok: false,
      reason: "empty",
      message: "Enter your Pro access code to unlock.",
    };
  }

  const expectedHash = (process.env.NEXT_PUBLIC_PRO_CODE_HASH ?? "")
    .trim()
    .toLowerCase();

  if (!expectedHash || !SHA256_HEX_PATTERN.test(expectedHash)) {
    return {
      ok: false,
      reason: "not-configured",
      message:
        "Pro code verification is not configured in this environment yet.",
    };
  }

  if (typeof crypto === "undefined" || !crypto.subtle?.digest) {
    return {
      ok: false,
      reason: "crypto-unavailable",
      message:
        "This browser context cannot run SHA-256 verification. Open ResitVibe over HTTPS.",
    };
  }

  try {
    const codeHash = await sha256Hex(normalizedCode);

    if (codeHash === expectedHash) {
      setProUnlocked(true);
      return {
        ok: true,
        message:
          "Pro unlocked! Midnight Thermal, Cyber Mint, and Gold VIP are ready.",
      };
    }

    return {
      ok: false,
      reason: "invalid",
      message: "That access code did not match. Double-check and try again.",
    };
  } catch {
    return {
      ok: false,
      reason: "crypto-unavailable",
      message: "Could not verify the access code. Please try again.",
    };
  }
}
