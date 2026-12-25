"use client";

import { useEffect, useRef } from "react";
import { initMorrow } from "@/lib/morrow/controller";
import "@/styles/morrow.css";
import DeviceScreens from "./DeviceScreens";
import Navbar from "./Navbar";
import StoryStage from "./StoryStage";
import DaySections from "./DaySections";
import CloseFooter from "./CloseFooter";

export default function MorrowPage() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    return initMorrow(el);
  }, []);

  return (
    <div
      ref={rootRef}
      className="morrow-shell box-border text-ink font-sans text-[15px] min-[820px]:text-[16px] leading-[1.5]"
    >
      <DeviceScreens />
      <Navbar />
      <main id="top" className="relative z-2">
        <StoryStage />
        <DaySections />
        <CloseFooter />
      </main>
    </div>
  );
}
