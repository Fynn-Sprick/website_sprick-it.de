"use server"

import { cookies } from "next/headers"

export async function setReducedMotion(value: boolean) {
  cookies().set("reduced-motion", value ? "true" : "false", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 365, // 1 Jahr
  })
}

export async function getReducedMotionPreference(): Promise<boolean> {
  const preference = cookies().get("reduced-motion")?.value
  return preference === "true"
}
