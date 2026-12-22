import { auth } from "../firebase";

// Images that aren't uploaded yet are files of the public site, so their
// previews come from there.
const SITE_URL = "https://www.beingbifrons.online";

const MAX_MEGABYTES = 10; // Cloudinary's limit on the free plan.

// The file types you can choose. Cloudinary checks them again, see
// server/signUpload.js.
export const IMAGE_TYPES = [
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/avif",
    "image/gif",
];

// The address to show an image in the admin panel: "images/a.webp" ->
// "https://www.beingbifrons.online/images/a.webp".
export const previewUrl = (address) => {
    try {
        return new URL(address, SITE_URL).href;
    } catch {
        return "";
    }
};

// What is wrong with a chosen file, or "" if it can be uploaded.
export const fileProblem = (file) => {
    if (!IMAGE_TYPES.includes(file.type)) {
        return "Choose a JPG, PNG, WebP, AVIF or GIF image.";
    }
    if (file.size > MAX_MEGABYTES * 1024 * 1024) {
        return `This image is too big. The limit is ${MAX_MEGABYTES} MB.`;
    }
    return "";
};

// Uploads an image and returns its address. Visitors get it at most `maxWidth`
// pixels wide, in the best format their browser supports. Errors have a message
// that can be shown.
export const uploadImage = async (file, maxWidth, signal) => {
    const permission = await requestJson("/api/sign-upload", {
        method: "POST",
        headers: { Authorization: `Bearer ${await auth.currentUser.getIdToken()}` },
        signal,
    });

    const body = new FormData();
    for (const [name, value] of Object.entries(permission.fields)) {
        body.append(name, value);
    }
    body.append("file", file);
    const image = await requestJson(permission.url, {
        method: "POST",
        body,
        signal,
    });

    return image.secure_url.replace(
        "/image/upload/",
        `/image/upload/c_limit,w_${maxWidth}/q_auto/f_auto/`,
    );
};

const requestJson = async (url, options) => {
    let response;
    try {
        response = await fetch(url, options);
    } catch (error) {
        if (error.name === "AbortError") throw error;
        throw new Error("Couldn't upload. Check your connection and try again.", {
            cause: error,
        });
    }
    const data = await response.json().catch(() => ({}));
    if (response.ok) return data;
    // Our own function answers with a text, Cloudinary with { message }.
    const reason = data.error?.message
        ? `Cloudinary refused this image: ${data.error.message}`
        : data.error;
    throw new Error(reason ?? "Something went wrong. Try again.");
};
