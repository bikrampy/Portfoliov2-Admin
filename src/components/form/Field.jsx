import { useFormContext } from "../../hooks/useFormContext";
import ColorInput from "./ColorInput";
import GroupField from "./GroupField";
import IconInput from "./IconInput";
import ImageInput from "./ImageInput";
import LinkInput from "./LinkInput";
import ListField from "./ListField";
import SocialLinksInput from "./SocialLinksInput";
import "../../assets/css/Field.css";

const TextInput = ({ value, onChange, ...props }) => (
    <input
        type="text"
        className="input"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        {...props}
    />
);

const TextArea = ({ value, onChange, ...props }) => (
    <textarea
        className="input"
        rows={4}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        {...props}
    />
);

const LinesInput = ({ value, onChange, ...props }) => (
    <TextArea
        value={value.join("\n")}
        onChange={(text) => onChange(text === "" ? [] : text.split("\n"))}
        {...props}
        rows={Math.max(4, value.length + 1)}
    />
);

const TimeZoneInput = (props) => (
    <>
        <TextInput {...props} list="time-zones" />
        <datalist id="time-zones">
            {Intl.supportedValuesOf("timeZone").map((zone) => (
                <option key={zone} value={zone} />
            ))}
        </datalist>
    </>
);

const SocialLinkInput = ({ value, onChange, ...props }) => {
    const { socialLinks } = useFormContext();
    return (
        <select
            className="input"
            value={value}
            onChange={(event) => onChange(event.target.value)}
            {...props}
        >
            <option value="">Choose a link</option>
            {socialLinks.map((link) => (
                <option key={link.id} value={link.id}>
                    {link.label}
                </option>
            ))}
        </select>
    );
};

const INPUTS = {
    text: TextInput,
    url: TextInput,
    link: LinkInput,
    image: ImageInput,
    textarea: TextArea,
    lines: LinesInput,
    timeZone: TimeZoneInput,
    color: ColorInput,
    icon: IconInput,
    socialLink: SocialLinkInput,
    socialLinks: SocialLinksInput,
};

// Draws one field from data/forms.js, whatever its type.
const Field = ({ field, value, onChange, path }) => {
    const { errors } = useFormContext();

    if (field.type === "note") return <p className="field-hint">{field.text}</p>;
    if (field.type === "group") {
        return <GroupField {...{ field, value, onChange, path }} />;
    }
    if (field.type === "list") {
        return <ListField {...{ field, value, onChange, path }} />;
    }
    if (field.type === "checkbox") {
        return (
            <label className="field field-checkbox">
                <input
                    type="checkbox"
                    checked={value}
                    onChange={(event) => onChange(event.target.checked)}
                />
                {field.label}
            </label>
        );
    }

    const Input = INPUTS[field.type];
    const id = `field-${path}`;
    const error = errors[path];
    const describedBy = [
        field.hint && `${id}-hint`,
        error && `${id}-error`,
    ].filter(Boolean);

    return (
        <div className="field">
            <label className="field-label" htmlFor={id}>
                {field.label}
                {field.optional && (
                    <span className="field-optional"> (optional)</span>
                )}
            </label>
            {field.hint && (
                <p className="field-hint" id={`${id}-hint`}>
                    {field.hint}
                </p>
            )}
            <Input
                id={id}
                value={value}
                onChange={onChange}
                {...(field.maxWidth && { maxWidth: field.maxWidth })}
                aria-invalid={error ? true : undefined}
                aria-describedby={describedBy.join(" ") || undefined}
            />
            {error && (
                <p className="field-error" id={`${id}-error`}>
                    {error}
                </p>
            )}
        </div>
    );
};

export default Field;
