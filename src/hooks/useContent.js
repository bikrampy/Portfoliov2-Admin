import { useCallback, useEffect, useState } from "react";
import { createContent, loadContent } from "../utils/content";
import { contentErrorMessage } from "../utils/errors";

// The portfolio content. `status` is "loading", "empty" (nothing imported yet),
// "ready" or "error" (it couldn't be loaded).
export const useContent = () => {
    const [state, setState] = useState({ status: "loading", content: null });
    const [importing, setImporting] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        let cancelled = false;
        loadContent().then(
            (content) => {
                if (cancelled) return;
                setState({ status: content ? "ready" : "empty", content });
            },
            (err) => {
                if (cancelled) return;
                setState({ status: "error", content: null });
                setError(contentErrorMessage(err));
            },
        );
        return () => {
            cancelled = true;
        };
    }, []);

    const importContent = useCallback(async () => {
        setImporting(true);
        setError("");
        try {
            // Loaded on demand: it is only ever needed once.
            const { buildInitialContent } = await import(
                "../utils/initialImport"
            );
            const content = await createContent(buildInitialContent());
            setState({ status: "ready", content });
        } catch (err) {
            setError(contentErrorMessage(err));
        } finally {
            setImporting(false);
        }
    }, []);

    return { ...state, error, importing, importContent };
};
