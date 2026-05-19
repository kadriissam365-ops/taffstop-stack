import { create } from "zustand";
import { persist } from "zustand/middleware";
import dayjs from "dayjs";

export type Profile = {
  quitDate: string; // ISO
  cigsPerDay: number;
  packPrice: number;
};

export type LogEntry = {
  id: string;
  type: "clean" | "relapse";
  count: number; // nombre de cigarettes en cas de rechute, 0 sinon
  date: string; // ISO date YYYY-MM-DD
  note?: string;
  createdAt: string;
};

type State = {
  profile: Profile | null;
  logs: LogEntry[];
  colorScheme: "light" | "dark";
  setProfile: (p: Profile) => void;
  addLog: (entry: Omit<LogEntry, "id" | "createdAt">) => void;
  removeLog: (id: string) => void;
  reset: () => void;
  toggleColorScheme: () => void;
  setColorScheme: (s: "light" | "dark") => void;
  exportData: () => string;
};

export const useTaffstopStore = create<State>()(
  persist(
    (set, get) => ({
      profile: null,
      logs: [],
      colorScheme: "light",
      setProfile: (p) => set({ profile: p }),
      addLog: (entry) =>
        set((state) => ({
          logs: [
            ...state.logs,
            {
              ...entry,
              id: crypto.randomUUID(),
              createdAt: dayjs().toISOString(),
            },
          ],
        })),
      removeLog: (id) =>
        set((state) => ({ logs: state.logs.filter((l) => l.id !== id) })),
      reset: () => set({ profile: null, logs: [] }),
      toggleColorScheme: () =>
        set((state) => ({
          colorScheme: state.colorScheme === "light" ? "dark" : "light",
        })),
      setColorScheme: (s) => set({ colorScheme: s }),
      exportData: () =>
        JSON.stringify(
          { profile: get().profile, logs: get().logs },
          null,
          2
        ),
    }),
    {
      name: "taffstop-stack-v1",
    }
  )
);
