import { useState } from "react";
import Button from "../ui/Button";
import Icon from "../ui/Icon";
import IconPicker from "./IconPicker";
import "../../assets/css/IconPicker.css";

// Shows the chosen icon, and opens the picker to change it.
const IconInput = ({ value, onChange, ...props }) => {
    const [picking, setPicking] = useState(false);

    return (
        <div className="icon-input">
            {value && (
                <span className="icon-current">
                    <Icon icon={value} aria-hidden="true" /> {value.name}
                </span>
            )}
            <Button
                {...props}
                aria-label={
                    value ? `Change icon, now ${value.name}` : "Choose icon"
                }
                onClick={() => setPicking(true)}
            >
                {value ? "Change icon" : "Choose icon"}
            </Button>
            {picking && (
                <IconPicker
                    onPick={onChange}
                    onClose={() => setPicking(false)}
                />
            )}
        </div>
    );
};

export default IconInput;
