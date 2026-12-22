import { INITIAL_CONTENT } from "../data/initialContent";
import { INITIAL_ICONS } from "../data/initialIcons";
import { toIconData } from "./iconData";

// Copies the content, replacing every `icon: "FaReact"` with that icon's
// drawing (see iconData.js).
const withIconData = (value) => {
    if (Array.isArray(value)) return value.map(withIconData);
    if (value === null || typeof value !== "object") return value;
    return Object.fromEntries(
        Object.entries(value).map(([key, inner]) => {
            if (key !== "icon") return [key, withIconData(inner)];
            const IconComponent = INITIAL_ICONS[inner];
            if (!IconComponent) throw new Error(`Unknown icon: "${inner}"`);
            return [key, toIconData(inner, IconComponent)];
        }),
    );
};

export const buildInitialContent = () => withIconData(INITIAL_CONTENT);
