"use client";

import { useState } from "react";
import { signOut } from "next-auth/react";
import { getErrorMessage } from "@/lib/utils";
import { useAppSelector } from "@/store/hooks";
import { useChangePasswordMutation, useChangePinMutation } from "./security-api";

const inputClass =
  "w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100";
const labelClass = "mb-1 block text-sm font-medium text-slate-700";

function PasswordForm() {
  const [changePassword, { isLoading }] = useChangePasswordMutation();
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (next.length < 8) {
      setError("New password must be at least 8 characters");
      return;
    }
    if (!/[A-Za-z]/.test(next) || !/\d/.test(next)) {
      setError("New password must contain a letter and a number");
      return;
    }
    if (next !== confirm) {
      setError("The new passwords do not match");
      return;
    }

    try {
      await changePassword({ currentPassword: current, newPassword: next }).unwrap();
      setCurrent("");
      setNext("");
      setConfirm("");
      setSuccess(
        "Password changed. Signing you out so you can sign in with the new password..."
      );
      // Stateless JWT sessions cannot be revoked server-side, so forcing a
      // fresh sign-in is the safest way to drop the old session cookie.
      setTimeout(() => signOut({ callbackUrl: "/login" }), 1500);
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div>
        <h2 className="font-semibold text-slate-900">Change password</h2>
        <p className="text-xs text-slate-500">
          Use at least 8 characters with a letter and a number.
        </p>
      </div>
      <div>
        <label htmlFor="current-password" className={labelClass}>
          Current password
        </label>
        <input
          id="current-password"
          type="password"
          autoComplete="current-password"
          required
          value={current}
          onChange={(event) => setCurrent(event.target.value)}
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="new-password" className={labelClass}>
          New password
        </label>
        <input
          id="new-password"
          type="password"
          autoComplete="new-password"
          required
          value={next}
          onChange={(event) => setNext(event.target.value)}
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="confirm-password" className={labelClass}>
          Confirm new password
        </label>
        <input
          id="confirm-password"
          type="password"
          autoComplete="new-password"
          required
          value={confirm}
          onChange={(event) => setConfirm(event.target.value)}
          className={inputClass}
        />
      </div>
      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}
      {success && (
        <p role="status" className="text-sm text-emerald-600">
          {success}
        </p>
      )}
      <button
        type="submit"
        disabled={isLoading}
        className="rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-800 disabled:opacity-60"
      >
        {isLoading ? "Updating..." : "Update password"}
      </button>
    </form>
  );
}

function PinForm() {
  const [changePin, { isLoading }] = useChangePinMutation();
  const [password, setPassword] = useState("");
  const [pin, setPin] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!/^\d{4}$/.test(pin)) {
      setError("PIN must be exactly 4 digits");
      return;
    }
    if (pin !== confirm) {
      setError("The PINs do not match");
      return;
    }

    try {
      await changePin({ currentPassword: password, newPin: pin }).unwrap();
      setPassword("");
      setPin("");
      setConfirm("");
      setSuccess("Transaction PIN updated. Use the new PIN for transfers and loan repayments.");
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div>
        <h2 className="font-semibold text-slate-900">Change transaction PIN</h2>
        <p className="text-xs text-slate-500">
          The 4-digit PIN used to confirm transfers and loan repayments. Your
          password is required to set a new PIN.
        </p>
      </div>
      <div>
        <label htmlFor="pin-password" className={labelClass}>
          Current password
        </label>
        <input
          id="pin-password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="new-pin" className={labelClass}>
          New PIN
        </label>
        <input
          id="new-pin"
          type="password"
          inputMode="numeric"
          autoComplete="off"
          maxLength={4}
          required
          value={pin}
          onChange={(event) => setPin(event.target.value.replace(/\D/g, ""))}
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="confirm-pin" className={labelClass}>
          Confirm new PIN
        </label>
        <input
          id="confirm-pin"
          type="password"
          inputMode="numeric"
          autoComplete="off"
          maxLength={4}
          required
          value={confirm}
          onChange={(event) => setConfirm(event.target.value.replace(/\D/g, ""))}
          className={inputClass}
        />
      </div>
      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}
      {success && (
        <p role="status" className="text-sm text-emerald-600">
          {success}
        </p>
      )}
      <button
        type="submit"
        disabled={isLoading}
        className="rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-800 disabled:opacity-60"
      >
        {isLoading ? "Updating..." : "Update PIN"}
      </button>
    </form>
  );
}

export default function SecuritySettings() {
  const role = useAppSelector((state) => state.auth.user?.role);

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Security</h1>
        <p className="text-sm text-slate-500">
          Change your sign-in password
          {role === "CUSTOMER" ? " and transaction PIN" : ""}.
        </p>
      </div>
      <PasswordForm />
      {role === "CUSTOMER" && <PinForm />}
    </div>
  );
}
