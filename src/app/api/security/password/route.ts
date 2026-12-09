import { NextResponse } from "next/server";
import { z } from "zod";
import { HttpError, handleApiError, requireUser } from "@/lib/auth-guard";
import { changePassword } from "@/lib/services/security";

const newPassword = z
  .string()
  .min(8, "Password must be at least 8 characters")
  .max(72, "Password is too long")
  .regex(/[A-Za-z]/, "Password must contain at least one letter")
  .regex(/\d/, "Password must contain at least one number");

export async function POST(req: Request) {
  try {
    const user = await requireUser();
    const parsed = z
      .object({
        currentPassword: z.string().min(1, "Enter your current password").max(72),
        newPassword,
      })
      .safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      throw new HttpError(400, parsed.error.issues[0]?.message ?? "Invalid input");
    }
    return NextResponse.json(
      await changePassword(
        user.id,
        parsed.data.currentPassword,
        parsed.data.newPassword
      )
    );
  } catch (error) {
    return handleApiError(error);
  }
}
