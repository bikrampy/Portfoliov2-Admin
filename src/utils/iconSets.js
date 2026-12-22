// All icon sets of react-icons, for the icon picker. Together they are very
// big, so each set is only downloaded when it is needed. The files are made by
// vite-plugin-icon-sets.js.
import { IconsManifest } from "react-icons/lib";

// The choices in the picker's "Icon set" menu. `sets` are the files to load.
export const ICON_CHOICES = [
    // Enough for most logos and symbols.
    { id: "most-used", name: "Most used sets", sets: ["fa", "si", "fa6", "vsc"] },
    {
        id: "all",
        name: "All sets (slow to load)",
        sets: IconsManifest.map((set) => set.id),
    },
    ...IconsManifest.map((set) => ({
        id: set.id,
        name: set.name,
        sets: [set.id],
    })).sort((a, b) => a.name.localeCompare(b.name)),
];

// Loads one set as [{ key, words, icon }]. `icon` is what gets saved (see
// iconData.js).
export const loadIconSet = async (id) => {
    const response = await fetch(`/icons/${id}.json`);
    if (!response.ok) throw new Error(`Couldn't load icon set "${id}"`);
    const icons = await response.json();
    return icons.map((icon) => ({
        key: `${id}/${icon.name}`,
        // The name without the set's prefix: "FaDocker" -> "docker".
        words: icon.name.replace(/^[A-Z][a-z]+(?=[A-Z\d])/, "").toLowerCase(),
        icon,
    }));
};

// The icons whose name contains every word you typed, best matches first.
export const searchIcons = (icons, query) => {
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (terms.length === 0) return icons;
    const joined = terms.join("");
    const rank = ({ words }) =>
        words === joined ? 0 : words.startsWith(joined) ? 1 : 2;
    return icons
        .filter(({ icon }) => {
            const name = icon.name.toLowerCase();
            return terms.every((term) => name.includes(term));
        })
        .sort((a, b) => rank(a) - rank(b) || a.words.length - b.words.length);
};
