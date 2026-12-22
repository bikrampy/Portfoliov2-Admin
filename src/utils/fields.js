// Helpers for working with the fields described in data/forms.js.

export const isShown = (field, parent) => !field.showIf || field.showIf(parent);

// The path of a field inside its form, e.g. "2.name". Used for element ids and
// to match errors to fields.
export const joinPath = (path, name) => (path === "" ? `${name}` : `${path}.${name}`);

const BLANK = {
    checkbox: false,
    color: "#ffffff",
    icon: null,
    lines: [],
    list: [],
    socialLinks: [],
};

// The starting value of a field in a newly added item.
const blankValue = (field) =>
    field.type === "group" ? blankGroup(field) : (BLANK[field.type] ?? "");

const blankGroup = ({ fields }) =>
    Object.fromEntries(
        fields
            .filter((field) => field.type !== "note")
            .map((field) => [field.name, blankValue(field)]),
    );

export const newItem = (listField) => ({
    id: crypto.randomUUID(),
    ...blankGroup(listField),
});

// Tidies a value before it is checked and saved: no spaces around texts and no
// empty lines in lists of texts.
export const cleanValue = (value) => {
    if (typeof value === "string") return value.trim();
    if (Array.isArray(value)) {
        return value.map(cleanValue).filter((item) => item !== "");
    }
    return value;
};

export const cleanForm = (field, value) => {
    // An icon's drawing is saved exactly as react-icons made it.
    if (field.type === "icon") return value;
    if (field.type === "list") {
        return value.map((item) => cleanFields(field, item));
    }
    if (field.type === "group") return cleanFields(field, value);
    return cleanValue(value);
};

const cleanFields = ({ fields }, value) =>
    fields
        .filter((field) => field.type !== "note")
        .reduce(
            (result, field) =>
                withValue(
                    result,
                    field.name,
                    cleanForm(field, value[field.name]),
                ),
            value,
        );

// A copy of an object or array with one value replaced.
export const withValue = (target, name, value) => {
    if (!Array.isArray(target)) return { ...target, [name]: value };
    const copy = [...target];
    copy[name] = value;
    return copy;
};
