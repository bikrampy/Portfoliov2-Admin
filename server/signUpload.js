// Gives the admin permission to upload one image to Cloudinary. The image goes
// straight from the browser to Cloudinary. This only signs the request, because
// signing needs the API secret, and that must never reach the browser.
import { createHash } from "node:crypto";

const SETTINGS = [
    "VITE_FIREBASE_API_KEY",
    "VITE_ADMIN_UID",
    "CLOUDINARY_CLOUD_NAME",
    "CLOUDINARY_API_KEY",
    "CLOUDINARY_API_SECRET",
];

// Rules Cloudinary applies to every upload. They are part of the signature, so
// the browser can't change them.
const UPLOAD_RULES = {
    allowed_formats: "jpg,png,webp,avif,gif",
    asset_folder: "portfolio",
    // Makes bigger images smaller before they are stored.
    transformation: "c_limit,h_1600,w_1600",
};

const refuse = (status, error) => Response.json({ error }, { status });

// Cloudinary's recipe: the fields sorted by name, then the secret, hashed.
export const createSignature = (fields, secret) => {
    const text = Object.keys(fields)
        .sort()
        .map((name) => `${name}=${fields[name]}`)
        .join("&");
    return createHash("sha256").update(text + secret).digest("hex");
};

// Asks Firebase whose login this is. Returns the user ID, or null if the login
// isn't valid.
const findUserId = async (idToken, apiKey) => {
    const response = await fetch(
        `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${apiKey}`,
        {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ idToken }),
        },
    );
    if (response.status >= 500) throw new Error("Firebase is unavailable");
    if (!response.ok) return null;
    const { users } = await response.json();
    return users?.[0]?.localId ?? null;
};

export const signUpload = async (request, env) => {
    const idToken = request.headers
        .get("Authorization")
        ?.match(/^Bearer (.+)$/)?.[1];
    if (!idToken) return refuse(401, "Log in first.");

    const missing = SETTINGS.filter((name) => !env[name]);
    if (missing.length > 0) {
        return refuse(
            500,
            `Uploads aren't set up yet. Missing: ${missing.join(", ")}.`,
        );
    }

    let userId;
    try {
        userId = await findUserId(idToken, env.VITE_FIREBASE_API_KEY);
    } catch {
        return refuse(502, "Couldn't check your login. Try again.");
    }
    if (!userId) {
        return refuse(401, "Your login has expired. Log out and in again.");
    }
    if (userId !== env.VITE_ADMIN_UID) {
        return refuse(403, "This account can't upload images.");
    }

    const fields = {
        ...UPLOAD_RULES,
        timestamp: String(Math.floor(Date.now() / 1000)),
    };
    return Response.json({
        url: `https://api.cloudinary.com/v1_1/${env.CLOUDINARY_CLOUD_NAME}/image/upload`,
        fields: {
            ...fields,
            api_key: env.CLOUDINARY_API_KEY,
            signature: createSignature(fields, env.CLOUDINARY_API_SECRET),
        },
    });
};
