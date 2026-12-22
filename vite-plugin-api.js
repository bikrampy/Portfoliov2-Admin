// Runs the upload function while developing. Online, Vercel runs it by itself
// (see api/sign-upload.js).
import { loadEnv } from "vite";
import { signUpload } from "./server/signUpload.js";

export const apiPlugin = () => ({
    name: "api",
    configureServer(server) {
        const { mode, envDir } = server.config;
        // Also reads the settings without VITE_, which Vite keeps out of the
        // browser.
        const env = loadEnv(mode, envDir, "");

        server.middlewares.use("/api/sign-upload", async (req, res, next) => {
            if (req.method !== "POST") return next();
            try {
                const url = new URL(req.originalUrl, "http://localhost");
                const request = new Request(url, {
                    method: "POST",
                    headers: { Authorization: req.headers.authorization ?? "" },
                });
                const response = await signUpload(request, env);
                res.statusCode = response.status;
                res.setHeader("Content-Type", "application/json");
                res.end(await response.text());
            } catch (error) {
                next(error);
            }
        });
    },
});
