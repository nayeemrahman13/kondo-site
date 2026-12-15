import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** False in the server-rendered HTML and during hydration, true once React handles events. */
export function useHydrated() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
