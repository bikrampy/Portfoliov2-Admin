// Checks a form before it is saved, so a mistake can't break the public site.
import { isShown, joinPath } from "./fields";

const isWebAddress = (text) => {
    if (!/^https?:\/\/\S+$/i.test(text)) return false;
    try {
        return new URL(text).hostname.includes(".");
    } catch {
        return false;
    }
};

// A file in the site's public folder, e.g. /images/me.webp or pdfs/resume.pdf.
const isSiteFile = (text) =>
    /^(\/(?!\/)|images\/|pdfs\/)[\w./%-]+$/.test(text);

const isMailOrPhone = (text) =>
    /^mailto:[^\s@]+@[^\s@]+\.[^\s@]+$/i.test(text) ||
    /^tel:\+?[\d -]+$/i.test(text);

const isTimeZone = (text) => {
    try {
        new Intl.DateTimeFormat("en", { timeZone: text });
        return true;
    } catch {
        return false;
    }
};

// Returns what is wrong with one filled-in value, or nothing if it's fine.
const CHECKS = {
    url: (value) =>
        isWebAddress(value) ? "" : "Enter a full address, starting with https://",
    link: (value) =>
        isWebAddress(value) || isMailOrPhone(value) || isSiteFile(value)
            ? ""
            : "Enter an address starting with https:// or mailto:, or a file such as pdfs/resume.pdf",
    image: (value) =>
        isWebAddress(value) || isSiteFile(value)
            ? ""
            : "Enter an address starting with https://, or a file such as /images/photo.webp",
    color: (value) =>
        /^#[\da-f]{6}$/i.test(value) ? "" : "Enter a colour such as #34d399",
    timeZone: (value) =>
        isTimeZone(value) ? "" : "Pick a time zone from the list, e.g. Asia/Kolkata",
    lines: (value) =>
        new Set(value).size === value.length ? "" : "The same text is in here twice.",
    socialLink: (value, { socialLinks }) =>
        socialLinks.some((link) => link.id === value)
            ? ""
            : "This link no longer exists. Choose another one.",
    socialLinks: (value, { socialLinks }) =>
        value.every((id) => socialLinks.some((link) => link.id === id))
            ? ""
            : "One of these links no longer exists. Remove it.",
};

const isEmpty = (value) =>
    value === "" ||
    value === null ||
    value === undefined ||
    (Array.isArray(value) && value.length === 0);

const checkValue = (field, value, context) => {
    if (isEmpty(value)) {
        const mayBeEmpty =
            field.optional || ["list", "socialLinks"].includes(field.type);
        return mayBeEmpty ? "" : "This can't be empty.";
    }
    if (field.pattern && !field.pattern.test(value)) return field.patternMessage;
    return CHECKS[field.type]?.(value, context) ?? "";
};

// `context.socialLinks` is the saved list of social links. Returns the problems
// as { path: message }, which is empty when the form can be saved.
export const validateForm = (field, value, context, path = "") => {
    if (field.type === "list") {
        return Object.assign(
            {},
            ...value.map((item, index) =>
                validateFields(field, item, context, joinPath(path, index)),
            ),
        );
    }
    if (field.type === "group") {
        return validateFields(field, value, context, path);
    }
    const message = checkValue(field, value, context);
    return message ? { [path]: message } : {};
};

const validateFields = ({ fields }, value, context, path) =>
    Object.assign(
        {},
        ...fields
            .filter((field) => field.type !== "note" && isShown(field, value))
            .map((field) =>
                validateForm(
                    field,
                    value[field.name],
                    context,
                    joinPath(path, field.name),
                ),
            ),
    );

// Social links that would be deleted by saving `nextLinks`, but that the Hero or
// Contact section still shows. Returns a message, or "" if there are none.
export const usedLinksMessage = (content, nextLinks) => {
    const remaining = new Set(nextLinks.map((link) => link.id));
    const places = [
        ["Hero", content.hero.contactButtons.map((button) => button.linkId)],
        ["Hero", content.hero.socialLinks],
        ["Section texts > Contact", content.sections.contact.links],
    ];
    const problems = places.flatMap(([place, ids]) =>
        ids
            .filter((id) => !remaining.has(id))
            .map((id) => {
                const link = content.socialLinks.find((item) => item.id === id);
                return `${link?.label ?? id} is still used in ${place}.`;
            }),
    );
    if (problems.length === 0) return "";
    return `${[...new Set(problems)].join(" ")} Remove it there first, or discard your changes here.`;
};
