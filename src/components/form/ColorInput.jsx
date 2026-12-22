// A colour as text, with the browser's colour picker next to it.
const ColorInput = ({ value, onChange, ...props }) => (
    <div className="color-input">
        <input
            type="color"
            aria-label="Pick a colour"
            value={/^#[\da-f]{6}$/i.test(value) ? value : "#000000"}
            onChange={(event) => onChange(event.target.value)}
        />
        <input
            type="text"
            className="input"
            value={value}
            onChange={(event) => onChange(event.target.value)}
            {...props}
        />
    </div>
);

export default ColorInput;
