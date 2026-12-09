import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { HttpError } from "@/lib/auth-guard";

const BCRYPT_ROUNDS = 10;

// Sign-in password change. Current password must be verified first, so a
// stolen session alone cannot lock the real owner out of the account.
export async function changePassword(
  userId: string,
  currentPassword: string,
  newPassword: string
) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { passwordHash: true },
  });
  if (!user) throw new HttpError(404, "User not found");

  const currentValid = await bcrypt.compare(currentPassword, user.passwordHash);
  if (!currentValid) {
    throw new HttpError(400, "Your current password is incorrect");
  }

  if (await bcrypt.compare(newPassword, user.passwordHash)) {
    throw new HttpError(
      422,
      "New password must be different from the current password"
    );
  }

  await prisma.user.update({
    where: { id: userId },
    data: { passwordHash: await bcrypt.hash(newPassword, BCRYPT_ROUNDS) },
  });

  await prisma.auditLog.create({
    data: {
      actorId: userId,
      action: "PASSWORD_CHANGED",
      entity: "User",
      entityId: userId,
    },
  });

  return { ok: true };
}

// Transaction PIN change. Verifying the password (not the old PIN) proves the
// account owner is making the change, even if they recently forgot the PIN.
export async function changePin(
  userId: string,
  currentPassword: string,
  newPin: string
) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { passwordHash: true, pinHash: true },
  });
  if (!user) throw new HttpError(404, "User not found");

  const currentValid = await bcrypt.compare(currentPassword, user.passwordHash);
  if (!currentValid) {
    throw new HttpError(400, "Your current password is incorrect");
  }

  if (user.pinHash && (await bcrypt.compare(newPin, user.pinHash))) {
    throw new HttpError(422, "New PIN must be different from the current PIN");
  }

  await prisma.user.update({
    where: { id: userId },
    data: {
      pinHash: await bcrypt.hash(newPin, BCRYPT_ROUNDS),
      // A fresh PIN also clears any previous lockout.
      pinFailedAttempts: 0,
      pinLockedUntil: null,
    },
  });

  await prisma.auditLog.create({
    data: {
      actorId: userId,
      action: "PIN_CHANGED",
      entity: "User",
      entityId: userId,
    },
  });

  return { ok: true };
}
