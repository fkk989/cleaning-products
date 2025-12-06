import crypto from "crypto";

const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
const ADMIN_PASSWORD_HASH = process.env.ADMIN_PASSWORD_HASH;

function hashPassword(password: string): string {
  return crypto.createHash("sha256").update(password).digest("hex");
}

export function validateAdminCredentials(
  email: string,
  password: string
): boolean {
  console.log("email: ", email, "ADMIN_EMAIL: ", ADMIN_EMAIL);
  console.log(email !== ADMIN_EMAIL);
  if (email !== ADMIN_EMAIL) return false;

  // const passwordHash = hashPassword(password);
  const expectedHash = ADMIN_PASSWORD_HASH;

  return password === expectedHash;
}

export function getAdminToken(email: string): string {
  return Buffer.from(`${email}:${Date.now()}`).toString("base64");
}

export function validateAdminToken(token: string): boolean {
  try {
    const decoded = Buffer.from(token, "base64").toString("utf-8");
    const [email] = decoded.split(":");
    return email === ADMIN_EMAIL;
  } catch {
    return false;
  }
}
