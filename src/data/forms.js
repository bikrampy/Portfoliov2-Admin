// Describes the edit form of every part of the content. The fields are drawn by
// components/form/Field.jsx and checked by utils/validate.js.
//
// Every field has a `type`, plus a `name` and `label` when it is inside a group.
//   text, textarea   plain text
//   lines            a list of texts, one per line
//   checkbox, color, timeZone, icon
//   url              a web address (https://...)
//   link             a web address, mailto:, tel:, an uploaded PDF or a file of
//                    the site
//   image            { maxWidth }: an uploaded image, a web address or a file of
//                    the site. Uploads are shown at most maxWidth pixels wide:
//                    about 3x their size on the site, for sharp screens.
//   socialLink       one social link, saved as its id
//   socialLinks      several social links in order, saved as their ids
//   group            { fields }: an object
//   list             { itemName, titleField, fields }: items you can add,
//                    delete and reorder. Each gets an `id` by itself.
//   note             { text }: an explanation, saves nothing
// Optional on any field:
//   optional         may be left empty
//   hint             small text below the label
//   showIf(parent)   only show (and check) the field when this returns true
//   pattern, patternMessage   the text must match this

const PROFILE = {
    type: "group",
    fields: [
        { name: "name", label: "Name", type: "text" },
        {
            name: "role",
            label: "Role",
            type: "text",
            hint: 'Shown as "I\'m a {role}."',
        },
        { name: "location", label: "Location", type: "text" },
        {
            name: "timeZone",
            label: "Time zone",
            type: "timeZone",
            hint: "For the clock next to your location, e.g. Asia/Kolkata.",
        },
        { name: "image", label: "Photo", type: "image", maxWidth: 336 },
        {
            name: "availability",
            label: "Status",
            type: "text",
            hint: "The text next to the green dot.",
        },
        { name: "availabilityLink", label: "Status link", type: "url" },
    ],
};

const HERO = {
    type: "group",
    fields: [
        { name: "greeting", label: "Greeting", type: "text" },
        {
            name: "greetingEmoji",
            label: "Greeting emoji",
            type: "text",
            optional: true,
        },
        {
            name: "bio",
            label: "Bio",
            type: "group",
            hint: 'Shown as "I\'m a {role}. {intro} {technologies}, {outro} {highlight} {ending}".',
            fields: [
                { name: "intro", label: "Intro", type: "textarea" },
                {
                    name: "technologies",
                    label: "Technologies",
                    type: "list",
                    itemName: "technology",
                    titleField: "name",
                    fields: [
                        { name: "name", label: "Name", type: "text" },
                        { name: "icon", label: "Icon", type: "icon" },
                    ],
                },
                { name: "outro", label: "Outro", type: "text" },
                {
                    name: "highlight",
                    label: "Highlight",
                    type: "group",
                    fields: [
                        { name: "name", label: "Text", type: "text" },
                        { name: "icon", label: "Icon", type: "icon" },
                    ],
                },
                { name: "ending", label: "Ending", type: "text" },
            ],
        },
        {
            name: "contactButtons",
            label: "Big buttons",
            type: "list",
            itemName: "button",
            titleField: "label",
            fields: [
                { name: "label", label: "Button text", type: "text" },
                { name: "linkId", label: "Opens", type: "socialLink" },
            ],
        },
        {
            name: "socialLinks",
            label: "Small icon links",
            type: "socialLinks",
        },
    ],
};

const SOCIAL_LINKS = {
    type: "list",
    itemName: "link",
    titleField: "label",
    fields: [
        { name: "label", label: "Name", type: "text" },
        { name: "icon", label: "Icon", type: "icon" },
        {
            name: "url",
            label: "Address",
            type: "link",
            hint: "https://..., mailto:you@example.com, or a PDF. Empty the address to upload a PDF.",
            showIf: (link) => link.id !== "github",
        },
        {
            type: "note",
            text: "This address is made from your username in the GitHub section.",
            showIf: (link) => link.id === "github",
        },
    ],
};

const SKILLS = {
    type: "list",
    itemName: "skill",
    titleField: "name",
    fields: [
        { name: "name", label: "Name", type: "text" },
        { name: "icon", label: "Icon", type: "icon" },
        { name: "color", label: "Icon colour", type: "color" },
    ],
};

const EXPERIENCE = {
    type: "list",
    itemName: "job",
    titleField: "company",
    fields: [
        { name: "company", label: "Company", type: "text" },
        { name: "role", label: "Role", type: "text" },
        {
            name: "period",
            label: "Period",
            type: "text",
            hint: "For example: Apr 2025 - Jul 2025",
        },
        { name: "location", label: "Location", type: "text" },
        {
            name: "status",
            label: "Status",
            type: "text",
            hint: "For example: Completed",
        },
        { name: "url", label: "Company website", type: "url" },
        { name: "logo", label: "Logo", type: "image", maxWidth: 144 },
    ],
};

const PROJECTS = {
    type: "list",
    itemName: "project",
    titleField: "name",
    fields: [
        { name: "name", label: "Name", type: "text" },
        { name: "desc", label: "Description", type: "textarea" },
        {
            name: "tech",
            label: "Technologies",
            type: "lines",
            hint: "One per line.",
            optional: true,
        },
        {
            name: "banner",
            label: "Banner",
            type: "image",
            maxWidth: 1280,
            hint: "Wide images fit best, for example 1280 x 720.",
        },
        { name: "live", label: "Live site", type: "url" },
        {
            name: "repo",
            label: "GitHub repository",
            type: "url",
            hint: "Leave empty to hide the GitHub button.",
            optional: true,
        },
        {
            name: "isPrivate",
            label: "Show the private project badge",
            type: "checkbox",
        },
        {
            name: "hasWarning",
            label: "Show a warning badge",
            type: "checkbox",
        },
        {
            name: "warningText",
            label: "Warning text",
            type: "text",
            showIf: (project) => project.hasWarning,
        },
    ],
};

const GITHUB = {
    type: "group",
    fields: [
        {
            name: "username",
            label: "Username",
            type: "text",
            hint: "Used for your GitHub links and the contributions calendar.",
            pattern: /^[a-z\d][a-z\d-]{0,38}$/i,
            patternMessage: "Enter only the username, not the full address.",
        },
        {
            name: "calendarColors",
            label: "Calendar colours",
            type: "group",
            // A list of exactly five colours, so the names are positions.
            fields: [
                { name: 0, label: "No contributions", type: "color" },
                { name: 1, label: "A few", type: "color" },
                { name: 2, label: "Some", type: "color" },
                { name: 3, label: "Many", type: "color" },
                { name: 4, label: "Most", type: "color" },
            ],
        },
    ],
};

const SECTION_TEXTS = {
    type: "group",
    fields: [
        {
            name: "skills",
            label: "Skills",
            type: "group",
            fields: [{ name: "title", label: "Title", type: "text" }],
        },
        {
            name: "experience",
            label: "Experience",
            type: "group",
            fields: [
                { name: "title", label: "Title", type: "text" },
                {
                    name: "calendarLoadingText",
                    label: "While the calendar loads",
                    type: "text",
                },
                {
                    name: "calendarErrorText",
                    label: "If the calendar can't load",
                    type: "text",
                },
            ],
        },
        {
            name: "projects",
            label: "Projects",
            type: "group",
            fields: [
                { name: "title", label: "Title", type: "text" },
                {
                    name: "techLabel",
                    label: "Label above the technologies",
                    type: "text",
                },
                {
                    name: "privateBadge",
                    label: "Private project badge",
                    type: "group",
                    fields: [
                        { name: "title", label: "Title", type: "text" },
                        { name: "message", label: "Message", type: "text" },
                    ],
                },
                {
                    name: "warningBadgeTitle",
                    label: "Warning badge title",
                    type: "text",
                },
                {
                    name: "moreLabel",
                    label: '"More projects" button',
                    type: "text",
                },
            ],
        },
        {
            name: "blog",
            label: "Blog",
            type: "group",
            fields: [
                { name: "title", label: "Title", type: "text" },
                {
                    name: "textBefore",
                    label: "Text before the link",
                    type: "text",
                },
                { name: "linkLabel", label: "Link text", type: "text" },
                { name: "url", label: "Link", type: "url" },
                {
                    name: "textAfter",
                    label: "Text after the link",
                    type: "text",
                    optional: true,
                },
            ],
        },
        {
            name: "contact",
            label: "Contact",
            type: "group",
            fields: [
                { name: "title", label: "Title", type: "text" },
                { name: "description", label: "Text", type: "textarea" },
                { name: "links", label: "Links", type: "socialLinks" },
            ],
        },
    ],
};

const FOOTER = {
    type: "group",
    fields: [
        { name: "quote", label: "Quote", type: "text" },
        { name: "madeWith", label: "Made with", type: "text" },
        { name: "credit", label: "Credit", type: "text" },
        {
            name: "copyrightNote",
            label: "Copyright note",
            type: "text",
            hint: 'Shown after "© {current year}."',
        },
    ],
};

// In menu order. `id` is the name of that part in Firestore.
export const FORMS = [
    { id: "profile", title: "Profile", field: PROFILE },
    { id: "hero", title: "Hero", field: HERO },
    { id: "socialLinks", title: "Social links", field: SOCIAL_LINKS },
    { id: "skills", title: "Skills", field: SKILLS },
    { id: "experience", title: "Experience", field: EXPERIENCE },
    { id: "projects", title: "Projects", field: PROJECTS },
    { id: "github", title: "GitHub", field: GITHUB },
    { id: "sections", title: "Section texts", field: SECTION_TEXTS },
    { id: "footer", title: "Footer", field: FOOTER },
];
