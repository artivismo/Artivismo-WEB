import dotenv from "dotenv";
import path from "path";
import { readFileSync } from "fs";
import { initializeApp, cert, getApps } from "firebase-admin/app";
import { getFirestore, FieldValue } from "firebase-admin/firestore";

// carrega o .env de servidor/.env, independente de onde o comando é executado
dotenv.config({ path: path.resolve(__dirname, "../.env") });

const keyPath = process.env.FIREBASE_KEY_PATH;
if (!keyPath) throw new Error("FIREBASE_KEY_PATH não definida no .env");

const serviceAccount = JSON.parse(readFileSync(keyPath, "utf-8"));

if (getApps().length === 0) {
  initializeApp({ credential: cert(serviceAccount) });
}

export const db = getFirestore();
export { FieldValue };