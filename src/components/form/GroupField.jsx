import { isShown, joinPath, withValue } from "../../utils/fields";
import Field from "./Field";

// Several fields that belong together. Without a label it is only the fields.
const GroupField = ({ field, value, onChange, path }) => {
    const fields = field.fields
        .filter((inner) => isShown(inner, value))
        .map((inner) => (
            <Field
                key={inner.name ?? inner.text}
                field={inner}
                value={value[inner.name]}
                onChange={(next) => onChange(withValue(value, inner.name, next))}
                path={joinPath(path, inner.name)}
            />
        ));

    if (!field.label) return fields;
    return (
        <fieldset className="field-group">
            <legend>{field.label}</legend>
            {field.hint && <p className="field-hint">{field.hint}</p>}
            {fields}
        </fieldset>
    );
};

export default GroupField;
