import { useCallback, useEffect, useState } from "react";
import { createContent, loadContent, savePart } from "../utils/content";
import { contentErrorMessage } from "../utils/errors";

const isSame = (a, b) => JSON.stringify(a) === JSON.stringify(b);

const without = (object, key) => {
    const copy = { ...object };
    delete copy[key];
    return copy;
};

// The portfolio content. `status` is "loading", "empty" (nothing imported yet),
// "ready" or "error" (it couldn't be loaded).
//
// `content` is what is saved in Firestore. `drafts` holds the parts you have
// changed but not saved yet, e.g. { skills: [...] }.
export const useContent = () => {
    const [state, setState] = useState({ status: "loading", content: null });
    const [drafts, setDrafts] = useState({});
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

    // Changing a part back to what is saved removes its draft.
    const changePart = (part, value) =>
        setDrafts((current) =>
            isSame(value, state.content[part])
                ? without(current, part)
                : { ...current, [part]: value },
        );

    const discardPart = (part) =>
        setDrafts((current) => without(current, part));

    // Returns an error message, or "" when it was saved.
    const saveContentPart = async (part, value) => {
        try {
            await savePart(part, value);
        } catch (err) {
            return contentErrorMessage(err);
        }
        setState((current) => ({
            ...current,
            content: { ...current.content, [part]: value },
        }));
        setDrafts((current) => without(current, part));
        return "";
    };

    return {
        ...state,
        error,
        importing,
        importContent,
        drafts,
        changePart,
        discardPart,
        savePart: saveContentPart,
    };
};
