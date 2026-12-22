// The content your site had when the admin panel was made, copied from
// frontend/src/data/Constants.js. It is only used once, by the "Import content"
// button, to fill an empty Firestore. After that, Firestore is what counts and
// changing this file does nothing.
//
// The SEO texts are not here: they stay in the frontend's code.

const PROFILE = {
    name: "Bikram Saha",
    role: "Full Stack Web Developer",
    location: "Kolkata, India",
    // The clock next to your location shows the time here. Use an IANA time
    // zone name, e.g. "Asia/Kolkata" or "Europe/London".
    timeZone: "Asia/Kolkata",
    image: "/images/profile/pfp.webp",
    availability: "Learning PHP",
    availabilityLink: "https://www.php.net/",
};

// `id` is how other sections refer to a link (see HERO and SECTIONS.contact).
const SOCIAL_LINKS = [
    {
        id: "twitter",
        label: "Twitter",
        icon: "FaTwitter",
        url: "https://x.com/beingbifrons",
    },
    {
        id: "github",
        label: "GitHub",
        icon: "FaGithub",
        url: "", // Built from GITHUB.username, so leave empty.
    },
    {
        id: "linkedin",
        label: "LinkedIn",
        icon: "FaLinkedin",
        url: "https://www.linkedin.com/in/bikram-saha-993455312",
    },
    {
        id: "instagram",
        label: "Instagram",
        icon: "FaInstagram",
        url: "https://www.instagram.com/beingbifrons",
    },
    {
        id: "email",
        label: "Email",
        icon: "FaEnvelope",
        url: "mailto:bikramsahanolimit@gmail.com",
    },
    {
        id: "resume",
        label: "Resume",
        icon: "FaFileDownload",
        url: "pdfs/resume.pdf",
    },
];

const HERO = {
    greeting: "Hey It's me",
    greetingEmoji: "❤️",
    // Rendered as: "I'm a {role}. {intro} {technologies}, {outro} {highlight} {ending}"
    bio: {
        intro: "I love building solutions and solving problems. I enjoy crafting websites with",
        technologies: [
            { id: "react", name: "React", icon: "FaReact" },
            { id: "angular", name: "Angular", icon: "SiAngular" },
            { id: "javascript", name: "Javascript", icon: "SiJavascript" },
            { id: "typescript", name: "TypeScript", icon: "SiTypescript" },
            { id: "tailwind", name: "Tailwind", icon: "SiTailwindcss" },
        ],
        outro: "and I live on the",
        highlight: { name: "terminal", icon: "FaTerminal" },
        ending: "mostly.",
    },
    // Big buttons, linked by SOCIAL_LINKS id, with their own button text.
    contactButtons: [
        { id: "instagram", linkId: "instagram", label: "Instagram" },
        { id: "email", linkId: "email", label: "Email Me" },
    ],
    // Small icon-only links, by SOCIAL_LINKS id.
    socialLinks: ["twitter", "github", "resume"],
};

const SKILLS = [
    { id: "html", name: "HTML", icon: "FaHtml5", color: "#E34C26" },
    { id: "css", name: "CSS", icon: "FaCss3Alt", color: "#3C99DC" },
    { id: "javascript", name: "JavaScript", icon: "FaJs", color: "#F0DB4F" },
    {
        id: "typescript",
        name: "TypeScript",
        icon: "SiTypescript",
        color: "#3178C6",
    },
    { id: "react", name: "React", icon: "FaReact", color: "#61DAFB" },
    { id: "nodejs", name: "NodeJS", icon: "FaNodeJs", color: "#68A063" },
    { id: "mongoose", name: "Mongoose", icon: "SiMongoose", color: "#B5A27F" },
    { id: "angular", name: "Angular", icon: "FaAngular", color: "#E40035" },
    { id: "python", name: "Python", icon: "FaPython", color: "#3776AB" },
    { id: "pydantic", name: "Pydantic", icon: "SiPydantic", color: "#E92063" },
    { id: "django", name: "Django", icon: "SiDjango", color: "#092E20" },
    { id: "flask", name: "Flask", icon: "SiFlask", color: "#FFFFFF" },
    { id: "mysql", name: "MySQL", icon: "SiMysql", color: "#00758F" },
    { id: "mongodb", name: "MongoDB", icon: "SiMongodb", color: "#00ED64" },
    { id: "php", name: "PHP", icon: "FaPhp", color: "#787CB5" },
    { id: "git", name: "Git", icon: "FaGitAlt", color: "#F1502F" },
    { id: "github", name: "GitHub", icon: "FaGithubAlt", color: "#FFFFFF" },
    { id: "vscode", name: "VS Code", icon: "VscCode", color: "#007ACC" },
    { id: "vercel", name: "Vercel", icon: "SiVercel", color: "#FFFFFF" },
    { id: "notion", name: "Notion", icon: "SiNotion", color: "#FFFFFF" },
    { id: "godaddy", name: "GoDaddy", icon: "SiGodaddy", color: "#1BDBDB" },
    { id: "msoffice", name: "MS Office", icon: "FaFileWord", color: "#EA3E23" },
];

const EXPERIENCE = [
    {
        id: "ardent-computech",
        company: "Ardent Computech Pvt. Ltd.",
        role: "Cloud Based Full Stack Dev Intern",
        period: "Apr 2025 - Jul 2025",
        location: "India (Kolkata)",
        status: "Completed",
        logo: "images/misc/ardentlogo.webp",
        url: "https://www.ardentcollaborations.com/",
    },
];

// The GitHub profile link and the "More Projects" link are built from
// `username`, and the contributions calendar in the Experience section uses it.
const GITHUB = {
    username: "bikrampy",
    // Five shades, from "no contributions" to "most contributions".
    calendarColors: ["#383838", "#0e4429", "#006d32", "#26a641", "#39d353"],
};

// Every project has the same fields. Leave `repo` or `warningText` as ""
// when not needed.
const PROJECTS = [
    {
        id: "switch",
        name: "Switch",
        desc: "Developed a full-stack e-commerce platform using Python and Django, featuring a complete customer journey from browsing to checkout.",
        tech: [
            "Django",
            "HTML5",
            "Tailwind CSS",
            "PostgreSQL",
            "Supabase",
            "Cloudinary",
        ],
        banner: "images/misc/cover-switch.webp",
        live: "https://switch-fn0t.onrender.com",
        repo: "https://github.com/bikrampy/SwitchECommerce",
        isPrivate: false,
        hasWarning: false,
        warningText: "",
    },
    {
        id: "draftora",
        name: "Draftora",
        desc: "Production-ready full-stack blogging platform with JWT authentication, OTP-based password recovery, and cloud media management.",
        tech: [
            "Node.js",
            "Express.js",
            "MongoDB Atlas",
            "Mongoose",
            "JWT",
            "EJS",
            "Tailwind CSS",
            "Cloudinary",
            "Multer",
            "Helmet",
            "Express Rate Limit",
            "Resend",
        ],
        banner: "images/misc/cover-draftora.webp",
        live: "https://draftora.beingbifrons.online/",
        repo: "https://github.com/bikrampy/Draftora",
        isPrivate: false,
        hasWarning: false,
        warningText: "",
    },
    {
        id: "snip",
        name: "Snip",
        desc: "A modern URL Shortener web application using Node.js, Express.js, MongoDB, and EJS. Implemented JWT authentication with cookies, protected routes, user-specific URL management, CRUD operations, and clean short-link routing architecture.",
        tech: [
            "Node.js",
            "Express.js",
            "MongoDB",
            "Mongoose",
            "EJS",
            "JWT",
            "bcrypt",
            "Cookie Parser",
        ],
        banner: "images/misc/cover-snip.webp",
        live: "https://snip.beingbifrons.online/",
        repo: "https://github.com/bikrampy/Snip",
        isPrivate: false,
        hasWarning: false,
        warningText: "",
    },
    {
        id: "passwallet",
        name: "PassWallet",
        desc: "A modern password generator and manager built with React and React Router. The app allows users to generate secure passwords with customizable options, save them with associated site names.",
        tech: ["React.js", "HTML5", "TailwindCSS", "React-Router-Dom"],
        banner: "images/misc/cover-pm.webp",
        live: "https://password-manager.beingbifrons.online/",
        repo: "https://github.com/bikrampy/PasswordManager",
        isPrivate: false,
        hasWarning: false,
        warningText: "",
    },
    {
        id: "beingbifrons",
        name: "BeingBifrons",
        desc: "Fully responsive, modern portfolio using React.js, HTML, CSS, and JavaScript.",
        tech: ["React.js", "HTML5", "CSS3", "JS"],
        banner: "images/misc/cover-bb.webp",
        live: "https://www.beingbifrons.online",
        repo: "",
        isPrivate: true,
        hasWarning: false,
        warningText: "",
    },
];

// Section titles and other text shown on the page.
const SECTIONS = {
    skills: {
        title: "What I’ve Mastered",
    },
    experience: {
        title: "Where I’ve Delivered Results",
        // Shown in place of the GitHub contributions calendar.
        calendarLoadingText: "Loading contributions...",
        calendarErrorText: "Couldn't load GitHub contributions right now.",
    },
    projects: {
        title: "Recent Endeavors",
        techLabel: "Technologies Used:",
        privateBadge: {
            title: "Private Project!",
            message: "Github Repo/Code is not avaiable for this Project.",
        },
        warningBadgeTitle: "Alert!",
        // Links to your GitHub repositories page, built from GITHUB.username.
        moreLabel: "More Projects",
    },
    blog: {
        title: "Thoughts in words.",
        // Rendered as: "{textBefore} {linkLabel} {textAfter}"
        textBefore: "You really wanna read my blogs? Head over to",
        linkLabel: "My Blogs",
        url: "https://draftora.beingbifrons.online/",
        textAfter: "page.",
    },
    contact: {
        title: "Don’t Be a Stranger",
        description: "Whether it's business or just geeky stuff, I'm all ears.",
        // By SOCIAL_LINKS id.
        links: ["twitter", "github", "linkedin", "instagram"],
    },
};

const FOOTER = {
    quote: "Perfectly Imperfect.",
    madeWith: "Built with ❤️ and a little bit of stress.",
    credit: "Made by a human (BeingBifrons).",
    // Shown after "© {current year}."
    copyrightNote: "No AI was harmed in the making of this site.",
};

export const INITIAL_CONTENT = {
    profile: PROFILE,
    socialLinks: SOCIAL_LINKS,
    hero: HERO,
    skills: SKILLS,
    experience: EXPERIENCE,
    github: GITHUB,
    projects: PROJECTS,
    sections: SECTIONS,
    footer: FOOTER,
};
