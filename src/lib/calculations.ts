import dayjs from "dayjs";
import type { LogEntry, Profile } from "../store/useTaffstopStore";
import {
  HEALTH_MILESTONES,
  type Milestone,
  CIGS_PER_PACK,
  MINUTES_LOST_PER_CIG,
} from "./milestones";

export function pricePerCig(profile: Profile) {
  if (!profile.packPrice || !CIGS_PER_PACK) return 0;
  return profile.packPrice / CIGS_PER_PACK;
}

export function secondsSinceQuit(profile: Profile, logs: LogEntry[]): number {
  // Si rechute, le compteur repart à la dernière rechute
  const relapses = logs
    .filter((l) => l.type === "relapse")
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const reference = relapses[0]?.createdAt ?? profile.quitDate;
  return Math.max(0, dayjs().diff(dayjs(reference), "second"));
}

export function daysSinceQuit(profile: Profile, logs: LogEntry[]): number {
  return Math.floor(secondsSinceQuit(profile, logs) / 86400);
}

export function totalRelapseCigs(logs: LogEntry[]): number {
  return logs
    .filter((l) => l.type === "relapse")
    .reduce((sum, l) => sum + l.count, 0);
}

export function cigsAvoided(profile: Profile, logs: LogEntry[]): number {
  const elapsedDays =
    dayjs().diff(dayjs(profile.quitDate), "second") / 86400;
  const expected = elapsedDays * profile.cigsPerDay;
  return Math.max(0, expected - totalRelapseCigs(logs));
}

export function moneySaved(profile: Profile, logs: LogEntry[]): number {
  return cigsAvoided(profile, logs) * pricePerCig(profile);
}

export function lifeSavedMinutes(profile: Profile, logs: LogEntry[]): number {
  return cigsAvoided(profile, logs) * MINUTES_LOST_PER_CIG;
}

export function reachedMilestones(seconds: number): Milestone[] {
  return HEALTH_MILESTONES.filter((m) => seconds >= m.thresholdSeconds);
}

export function nextMilestone(seconds: number): Milestone | null {
  return (
    HEALTH_MILESTONES.find((m) => seconds < m.thresholdSeconds) ?? null
  );
}

export function formatDuration(seconds: number): string {
  if (seconds < 60) return `${seconds}s`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}min`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ${minutes % 60}min`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}j ${hours % 24}h`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mois ${days % 30}j`;
  const years = Math.floor(months / 12);
  return `${years}an${years > 1 ? "s" : ""} ${months % 12}mois`;
}

export function formatMinutes(minutes: number): string {
  if (minutes < 60) return `${Math.round(minutes)}min`;
  const hours = minutes / 60;
  if (hours < 24) return `${hours.toFixed(1)}h`;
  const days = hours / 24;
  if (days < 365) return `${days.toFixed(1)} jours`;
  return `${(days / 365).toFixed(1)} ans`;
}

export type DailyPoint = { date: string; cigs: number; saved: number };

export function buildDailySeries(
  profile: Profile,
  logs: LogEntry[],
  days = 14
): DailyPoint[] {
  const result: DailyPoint[] = [];
  const price = pricePerCig(profile);
  const start = dayjs().subtract(days - 1, "day").startOf("day");
  for (let i = 0; i < days; i++) {
    const d = start.add(i, "day");
    const dayKey = d.format("YYYY-MM-DD");
    const cigs = logs
      .filter((l) => l.type === "relapse" && l.date === dayKey)
      .reduce((sum, l) => sum + l.count, 0);
    const saved = Math.max(0, (profile.cigsPerDay - cigs) * price);
    result.push({ date: dayKey, cigs, saved });
  }
  return result;
}
