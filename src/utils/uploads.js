import { auth } from "../firebase";

// Files that aren't uploaded yet are part of the public site, so they are shown
// from there.
const SITE_URL = "https://www.beingbifrons.online";

const MAX_MEGABYTES = 10; // Cloudinary's limit on the free plan.

// What can be uploaded. Cloudinary checks the type again, see
// server/signUpload.js.
export const UPLOAD_KINDS = {
    image: {
        types: [
            "image/jpeg",
            "image/png",
            "image/webp",
            "image/avif",
            "image/gif",
        ],
        wrongType: "Choose a JPG, PNG, WebP, AVIF or GIF image.",
    },
    pdf: {
        types: ["application/pdf"],
        wrongType: "Choose a PDF file.",
    },
};

// The address to show a file in the admin panel: "images/a.webp" ->
// "https://www.beingbifrons.online/images/a.webp".
export const previewUrl = (address) => {
    try {
        return new URL(address, SITE_URL).href;
    } catch {
        return "";
    }
};

// Makes Cloudinary send an uploaded image at most `maxWidth` pixels wide, in the
// best format the visitor's browser supports.
export const withMaxWidth = (url, maxWidth) =>
    url.replace(
        "/image/upload/",
        `/image/upload/c_limit,w_${maxWidth}/q_auto/f_auto/`,
    );

// What is wrong with a chosen file, or "" if it can be uploaded.
export const fileProblem = (file, kind) => {
    const { types, wrongType } = UPLOAD_KINDS[kind];
    if (!types.includes(file.type)) return wrongType;
    if (file.size > MAX_MEGABYTES * 1024 * 1024) {
        return `This file is too big. The limit is ${MAX_MEGABYTES} MB.`;
    }
    return "";
};

// Uploads a file and returns its address. Errors have a message that can be
// shown.
export const uploadFile = async (file, kind, signal) => {
    const permission = await requestJson(`/api/sign-upload?kind=${kind}`, {
        method: "POST",
        headers: { Authorization: `Bearer ${await auth.currentUser.getIdToken()}` },
        signal,
    });

    const body = new FormData();
    for (const [name, value] of Object.entries(permission.fields)) {
        body.append(name, value);
    }
    body.append("file", file);
    const uploaded = await requestJson(permission.url, {
        method: "POST",
        body,
        signal,
    });
    return uploaded.secure_url;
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
        ? `Cloudinary refused this file: ${data.error.message}`
        : data.error;
    throw new Error(reason ?? "Something went wrong. Try again.");
};
