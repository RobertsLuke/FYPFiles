import admin from "firebase-admin";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Initialise with service account if available, otherwise use application default credentials.
const saPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH
  ?? path.join(__dirname, "..", "service-account.json");

if (fs.existsSync(saPath)) {
  const sa = JSON.parse(fs.readFileSync(saPath, "utf-8"));
  admin.initializeApp({ credential: admin.credential.cert(sa) });
  console.log("[Firebase] Admin SDK initialised with service account");
} else {
  // Falls back to GOOGLE_APPLICATION_CREDENTIALS or metadata server
  admin.initializeApp();
  console.log("[Firebase] Admin SDK initialised with default credentials");
}

/**
 * Verify a Firebase ID token and return the decoded claims.
 * Returns `null` if the token is missing or invalid.
 */
export async function verifyToken(idToken: string | undefined): Promise<admin.auth.DecodedIdToken | null> {
  if (!idToken) return null;
  try {
    return await admin.auth().verifyIdToken(idToken);
  } catch {
    return null;
  }
}
