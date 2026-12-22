// Offers every react-icons set as a plain file, /icons/fa.json, for the icon
// picker. As code, all sets together are too big for Vite to build.
import { createRequire } from "node:module";
import { IconsManifest } from "react-icons/lib";
import { toIconData } from "./src/utils/iconData.js";

const require = createRequire(import.meta.url);
const SET_IDS = IconsManifest.map((set) => set.id);

const iconSetJson = (id) =>
    JSON.stringify(
        Object.entries(require(`react-icons/${id}`))
            .filter(([, value]) => typeof value === "function")
            .map(([name, IconComponent]) => toIconData(name, IconComponent)),
    );

export const iconSetsPlugin = () => ({
    name: "icon-sets",
    // While developing: make a set when the picker asks for it.
    configureServer(server) {
        server.middlewares.use("/icons", (request, response, next) => {
            const id = request.url.match(/^\/(\w+)\.json/)?.[1];
            if (!SET_IDS.includes(id)) return next();
            response.setHeader("Content-Type", "application/json");
            response.end(iconSetJson(id));
        });
    },
    // When building: write them all into dist/icons.
    generateBundle() {
        for (const id of SET_IDS) {
            this.emitFile({
                type: "asset",
                fileName: `icons/${id}.json`,
                source: iconSetJson(id),
            });
        }
    },
});
