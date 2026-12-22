import Icon from "./Icon";
import "../../assets/css/ContentOverview.css";

const names = (items, key) => items.map((item) => item[key]).join(", ");

// What is saved in Firestore, one row per part of the site.
const ContentOverview = ({ content }) => {
    const rows = [
        ["Profile", `${content.profile.name}, ${content.profile.role}`],
        ["Hero", content.hero.greeting],
        ["Social links", names(content.socialLinks, "label")],
        [
            "Skills",
            <span className="overview-icons">
                {content.skills.map((skill) => (
                    <Icon
                        key={skill.id}
                        icon={skill.icon}
                        color={skill.color}
                        title={skill.name}
                    />
                ))}
            </span>,
        ],
        ["Experience", names(content.experience, "company")],
        ["Projects", names(content.projects, "name")],
        ["GitHub", content.github.username],
        ["Section texts", names(Object.values(content.sections), "title")],
        ["Footer", content.footer.quote],
    ];

    return (
        <>
            <h2 className="overview-title">Saved content</h2>
            <dl className="overview">
                {rows.map(([label, value]) => (
                    <div className="overview-row" key={label}>
                        <dt>{label}</dt>
                        <dd>{value}</dd>
                    </div>
                ))}
            </dl>
        </>
    );
};

export default ContentOverview;
