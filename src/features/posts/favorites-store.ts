import Storage from "expo-sqlite/kv-store";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type FavoritesState = {
  ids: number[];
  toggle: (id: number) => void;
};

/**
 * Sync read so we persist hydrate before first render,
 * this avoids flicker/flash empty on launch.
 */
const syncStorage = {
  getItem: (key: string) => Storage.getItemSync(key),
  setItem: (key: string, value: string) => Storage.setItemSync(key, value),
  removeItem: (key: string) => Storage.removeItemSync(key),
};

export const useFavorites = create<FavoritesState>()(
  persist(
    (set) => ({
      ids: [],
      toggle: (id) =>
        set(({ ids }) => ({
          ids: ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id],
        })),
    }),
    { name: "favorites", storage: createJSONStorage(() => syncStorage) },
  ),
);

export const useIsFavorite = (id: number) =>
  useFavorites((s) => s.ids.includes(id));
