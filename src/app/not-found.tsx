import type { Metadata } from "next";
import NotFoundSection from "@/components/sections/not-found-section";

export const metadata: Metadata = {
  title: "404 · Ordexe",
  description: "The requested page could not be found.",
};

export default function NotFound() {
  return <NotFoundSection />;
}
