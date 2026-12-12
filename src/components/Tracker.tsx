"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { track } from "@/lib/analytics";
export function Tracker() { const p = usePathname(); useEffect(() => { track("pageview"); }, [p]); return null; }
