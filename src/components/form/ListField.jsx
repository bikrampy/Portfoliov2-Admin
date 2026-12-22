import { useState } from "react";
import { useFormContext } from "../../hooks/useFormContext";
import { joinPath, newItem, withValue } from "../../utils/fields";
import Button from "../ui/Button";
import Icon from "../ui/Icon";
import GroupField from "./GroupField";
import MoveButtons from "./MoveButtons";
import "../../assets/css/ListField.css";

// Items you can add, open, edit, reorder and remove.
const ListField = ({ field, value: items, onChange, path }) => {
    const { errors } = useFormContext();
    const [openIds, setOpenIds] = useState([]);

    const toggle = (id) =>
        setOpenIds((ids) =>
            ids.includes(id) ? ids.filter((open) => open !== id) : [...ids, id],
        );

    const add = () => {
        const item = newItem(field);
        const firstField = joinPath(
            joinPath(path, items.length),
            field.fields[0].name,
        );
        onChange([...items, item]);
        setOpenIds((ids) => [...ids, item.id]);
        requestAnimationFrame(() =>
            document.getElementById(`field-${firstField}`)?.focus(),
        );
    };

    return (
        <div className="list">
            {field.label && <h3 className="list-title">{field.label}</h3>}
            {items.length === 0 && <p className="field-hint">Nothing here yet.</p>}
            <ol className="list-items">
                {items.map((item, index) => {
                    const itemPath = joinPath(path, index);
                    const hasError = Object.keys(errors).some((errorPath) =>
                        errorPath.startsWith(`${itemPath}.`),
                    );
                    // Items with a mistake open by themselves.
                    const isOpen = hasError || openIds.includes(item.id);
                    const name = item[field.titleField] || `new ${field.itemName}`;
                    return (
                        <li className="list-item" key={item.id}>
                            <div className="list-header">
                                <button
                                    type="button"
                                    className="list-toggle"
                                    aria-expanded={isOpen}
                                    onClick={() => toggle(item.id)}
                                >
                                    <span aria-hidden="true">
                                        {isOpen ? "−" : "+"}
                                    </span>
                                    {item.icon && (
                                        <Icon
                                            icon={item.icon}
                                            color={item.color}
                                            aria-hidden="true"
                                        />
                                    )}
                                    {name}
                                </button>
                                <MoveButtons
                                    items={items}
                                    index={index}
                                    name={name}
                                    onChange={onChange}
                                />
                            </div>
                            {isOpen && (
                                <div className="list-body">
                                    <GroupField
                                        field={{ fields: field.fields }}
                                        value={item}
                                        onChange={(next) =>
                                            onChange(withValue(items, index, next))
                                        }
                                        path={itemPath}
                                    />
                                </div>
                            )}
                        </li>
                    );
                })}
            </ol>
            <Button onClick={add}>+ Add {field.itemName}</Button>
        </div>
    );
};

export default ListField;
