import { beforeEach, expect, jest, test } from "@jest/globals";
import Storage from "expo-sqlite/kv-store";
import { useFavorites } from "../favorites-store";

jest.mock("expo-sqlite/kv-store", () => {
  const data = new Map<string, string>();
  return {
    __esModule: true,
    default: {
      getItemSync: (key: string) => data.get(key) ?? null,
      setItemSync: (key: string, value: string) => void data.set(key, value),
      removeItemSync: (key: string) => void data.delete(key),
    },
  };
});

beforeEach(() => {
  useFavorites.setState({ ids: [] });
});

test("toggle adds an id, then removes it", () => {
  useFavorites.getState().toggle(7);
  expect(useFavorites.getState().ids).toEqual([7]);

  useFavorites.getState().toggle(7);
  expect(useFavorites.getState().ids).toEqual([]);
});

test("writes favorites to storage", () => {
  useFavorites.getState().toggle(7);
  expect(Storage.getItemSync("favorites")).toContain("[7]");
});
