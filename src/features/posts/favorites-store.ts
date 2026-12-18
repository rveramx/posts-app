import Storage from "expo-sqlite/kv-store";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type FavoritesState = {
  ids: Record<number, true>;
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
      ids: {},
      toggle: (id) =>
        set((state) => {
          const ids = { ...state.ids };
          if (ids[id]) delete ids[id];
          else ids[id] = true;
          return { ids };
        }),
    }),
    { name: "favorites", storage: createJSONStorage(() => syncStorage) },
  ),
);

export const useIsFavorite = (id: number) =>
  useFavorites((state) => state.ids[id] === true);
