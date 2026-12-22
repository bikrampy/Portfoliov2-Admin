import { useEffect } from "react";

// While `active`, the browser asks before the page is closed or reloaded.
export const useLeaveWarning = (active) => {
    useEffect(() => {
        if (!active) return undefined;
        const warn = (event) => event.preventDefault();
        window.addEventListener("beforeunload", warn);
        return () => window.removeEventListener("beforeunload", warn);
    }, [active]);
};
