import type { ReactNode } from 'react';

// Design & UI
export interface TitleLine {
  text: string;
  color: string;
}

// Performance & Telemetry
export interface TelemetryStats {
  speed: number;
  rpm: string;
  throttle: string;
  brake: boolean;
  gear: number;
  ers: boolean;
}

export interface Metric {
  label: string;
  value: number;
  delay: number;
}

export interface ShowcaseSpec {
  val: string;
  unit: string;
  lbl: string;
}

// Engineering & Tech
export interface TechModule {
  id: number;
  title: string;
  val: string;
  unit: string;
  desc: string;
  icon: ReactNode;
  top: string;
  left: string;
}

export interface FeatureItem {
  number: string;
  title: string;
  desc: string;
  tag: string;
  icon: ReactNode;
  delay?: number;
}

// Team & Drivers
export interface DriverStat {
  val: string;
  lbl: string;
}

export interface DriverProfile {
  number: string;
  name: string;
  role: string;
  image: string;
  stats: DriverStat[];
  delay?: number;
}

// Timeline & Season
export interface SeasonEvent {
  id: string;
  year: string;
  name: string;
  loc: string;
  res: string;
}

// Visuals
export interface GalleryImage {
  src: string;
  caption: string;
}
