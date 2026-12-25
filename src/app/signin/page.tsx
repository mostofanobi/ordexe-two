import type { Metadata } from "next";
import SignInSection from "@/components/sections/sign-in-section";

export const metadata: Metadata = {
  title: "Sign in · Ordexe",
  description: "Sign in to Ordexe with your Google account.",
};

export default function SignInPage() {
  return <SignInSection />;
}
