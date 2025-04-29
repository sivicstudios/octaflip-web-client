// store/globalStore.ts
import { create } from "zustand";

type GlobalStore = Record<string, string>;

interface StoreState {
  store: GlobalStore;
  setValue: (key: string, value: string) => void;
  setBulkValues: (entries: [string, string][]) => void;
  getValue: (key: string) => string | undefined;
  clearStore: () => void;
}

export const useGlobalStore = create<StoreState>((set, get) => ({
  store: {},

  setValue: (key, value) => {
    const currentStore = get().store;
    const updatedStore = { ...currentStore, [key]: value };
    set({ store: updatedStore });
  },

  setBulkValues: (entries) => {
    const currentStore = get().store;
    const newEntries = Object.fromEntries(entries);
    set({ store: { ...currentStore, ...newEntries } });
  },

  getValue: (key) => get().store[key],

  clearStore: () => set({ store: {} }),
}));
