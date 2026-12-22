import Button from "../ui/Button";

// Up, down and remove buttons for one item of a list. `onChange` gets the
// changed list.
const MoveButtons = ({ items, index, name, onChange }) => {
    const move = (event, to) => {
        const button = event.currentTarget;
        const next = [...items];
        [next[index], next[to]] = [next[to], next[index]];
        onChange(next);
        // Moving the item on the page can drop the focus, so give it back.
        requestAnimationFrame(() => button.focus());
    };

    return (
        <span className="list-buttons">
            <Button
                aria-label={`Move ${name} up`}
                title="Move up"
                disabled={index === 0}
                onClick={(event) => move(event, index - 1)}
            >
                ↑
            </Button>
            <Button
                aria-label={`Move ${name} down`}
                title="Move down"
                disabled={index === items.length - 1}
                onClick={(event) => move(event, index + 1)}
            >
                ↓
            </Button>
            <Button
                aria-label={`Remove ${name}`}
                title="Remove"
                onClick={() => onChange(items.filter((_, i) => i !== index))}
            >
                ✕
            </Button>
        </span>
    );
};

export default MoveButtons;
