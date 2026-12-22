import { useSyncExternalStore } from "react";

const subscribe = (callback) => {
    window.addEventListener("hashchange", callback);
    return () => window.removeEventListener("hashchange", callback);
};

// The part of the address after "#", so a reload stays on the same form.
export const useHash = () =>
    useSyncExternalStore(subscribe, () => window.location.hash.slice(1));
