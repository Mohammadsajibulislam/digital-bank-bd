import { NextResponse } from "next/server";
import { z } from "zod";
import { HttpError, handleApiError, requireUser } from "@/lib/auth-guard";
import { changePin } from "@/lib/services/security";

export async function POST(req: Request) {
  try {
    // Only customers use a transaction PIN.
    const user = await requireUser(["CUSTOMER"]);
    const parsed = z
      .object({
        currentPassword: z.string().min(1, "Enter your current password").max(72),
        newPin: z.string().regex(/^\d{4}$/, "PIN must be exactly 4 digits"),
      })
      .safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      throw new HttpError(400, parsed.error.issues[0]?.message ?? "Invalid input");
    }
    return NextResponse.json(
      await changePin(user.id, parsed.data.currentPassword, parsed.data.newPin)
    );
  } catch (error) {
    return handleApiError(error);
  }
}
