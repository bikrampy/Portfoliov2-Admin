import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { ICON_CHOICES, loadIconSet, searchIcons } from "../../utils/iconSets";
import Button from "../ui/Button";
import Icon from "../ui/Icon";
import Message from "../ui/Message";

const PAGE_SIZE = 100;

// A window to search all react-icons icons and pick one.
const IconPicker = ({ onPick, onClose }) => {
    const dialogRef = useRef(null);
    const [query, setQuery] = useState("");
    const [choiceId, setChoiceId] = useState(ICON_CHOICES[0].id);
    // Loaded sets: { fa: [...], si: [...] }. A set that failed is null.
    const [loaded, setLoaded] = useState({});
    const [limit, setLimit] = useState(PAGE_SIZE);
    const deferredQuery = useDeferredValue(query);

    const { sets } = ICON_CHOICES.find((choice) => choice.id === choiceId);
    const loading = sets.some((id) => loaded[id] === undefined);
    const failed = sets.some((id) => loaded[id] === null);

    useEffect(() => {
        dialogRef.current.showModal();
    }, []);

    useEffect(() => {
        let cancelled = false;
        for (const id of sets) {
            loadIconSet(id)
                .catch(() => null)
                .then((icons) => {
                    if (cancelled) return;
                    setLoaded((current) =>
                        current[id] ? current : { ...current, [id]: icons },
                    );
                });
        }
        return () => {
            cancelled = true;
        };
    }, [sets]);

    const results = useMemo(
        () =>
            searchIcons(
                sets.flatMap((id) => loaded[id] ?? []),
                deferredQuery,
            ),
        [sets, loaded, deferredQuery],
    );

    const pick = (icon) => {
        onPick(icon);
        dialogRef.current.close();
    };

    return (
        <dialog
            ref={dialogRef}
            className="icon-picker"
            aria-label="Choose an icon"
            onClose={onClose}
        >
            <div className="icon-picker-header">
                <input
                    type="search"
                    className="input"
                    aria-label="Search icons"
                    placeholder="Search, e.g. docker"
                    autoFocus
                    value={query}
                    onChange={(event) => {
                        setQuery(event.target.value);
                        setLimit(PAGE_SIZE);
                    }}
                    onKeyDown={(event) => {
                        // Enter would otherwise save the form behind this.
                        if (event.key === "Enter") event.preventDefault();
                    }}
                />
                <select
                    className="input"
                    aria-label="Icon set"
                    value={choiceId}
                    onChange={(event) => {
                        setChoiceId(event.target.value);
                        setLimit(PAGE_SIZE);
                    }}
                >
                    {ICON_CHOICES.map((choice) => (
                        <option key={choice.id} value={choice.id}>
                            {choice.name}
                        </option>
                    ))}
                </select>
                <Button onClick={() => dialogRef.current.close()}>Cancel</Button>
            </div>
            <Message>
                {loading
                    ? "Loading icons..."
                    : `${results.length.toLocaleString("en")} icons`}
            </Message>
            {failed && (
                <Message tone="error">
                    Some icons couldn't be loaded. Check your connection and
                    reload the page.
                </Message>
            )}
            <div className="icon-results">
                {results.slice(0, limit).map(({ key, icon }) => (
                    <button
                        key={key}
                        type="button"
                        className="icon-result"
                        title={icon.name}
                        onClick={() => pick(icon)}
                    >
                        <Icon icon={icon} aria-hidden="true" />
                        <span>{icon.name}</span>
                    </button>
                ))}
            </div>
            {results.length > limit && (
                <Button onClick={() => setLimit(limit + PAGE_SIZE)}>
                    Show more
                </Button>
            )}
        </dialog>
    );
};

export default IconPicker;
