import { useFormContext } from "../../hooks/useFormContext";
import Icon from "../ui/Icon";
import MoveButtons from "./MoveButtons";
import "../../assets/css/ListField.css";

// Several social links in the order they are shown. `value` is their ids. The
// other props (id, aria-...) go to the "add" menu.
const SocialLinksInput = ({ value: ids, onChange, ...props }) => {
    const { socialLinks } = useFormContext();
    const unused = socialLinks.filter((link) => !ids.includes(link.id));

    return (
        <>
            <ol className="list-items">
                {ids.map((id, index) => {
                    const link = socialLinks.find((item) => item.id === id);
                    const name = link?.label ?? "Deleted link";
                    return (
                        <li className="list-item list-header" key={id}>
                            <span className="list-name">
                                {link && (
                                    <Icon icon={link.icon} aria-hidden="true" />
                                )}
                                {name}
                            </span>
                            <MoveButtons
                                items={ids}
                                index={index}
                                name={name}
                                onChange={onChange}
                            />
                        </li>
                    );
                })}
            </ol>
            <select
                className="input"
                value=""
                onChange={(event) => onChange([...ids, event.target.value])}
                disabled={unused.length === 0}
                {...props}
            >
                <option value="">
                    {unused.length === 0 ? "All links added" : "Add a link..."}
                </option>
                {unused.map((link) => (
                    <option key={link.id} value={link.id}>
                        {link.label}
                    </option>
                ))}
            </select>
        </>
    );
};

export default SocialLinksInput;
