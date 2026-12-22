import { FORMS } from "../../data/forms";
import { useHash } from "../../hooks/useHash";
import SectionForm from "../form/SectionForm";
import "../../assets/css/Editor.css";

// The menu, and the form of the part you chose. Changes you haven't saved are
// kept while you switch between forms.
const Editor = ({ content, drafts, onChange, onDiscard, onSave }) => {
    const hash = useHash();
    const active = FORMS.find((form) => form.id === hash) ?? FORMS[0];

    return (
        <div className="editor">
            <nav className="editor-menu" aria-label="Content">
                {FORMS.map(({ id, title }) => (
                    <a
                        key={id}
                        href={`#${id}`}
                        aria-current={id === active.id ? "page" : undefined}
                    >
                        {title}
                        {drafts[id] !== undefined && (
                            <span
                                className="editor-unsaved"
                                role="img"
                                aria-label="unsaved changes"
                                title="Unsaved changes"
                            >
                                ●
                            </span>
                        )}
                    </a>
                ))}
            </nav>
            <SectionForm
                key={active.id}
                form={active}
                content={content}
                draft={drafts[active.id]}
                onChange={onChange}
                onDiscard={onDiscard}
                onSave={onSave}
            />
        </div>
    );
};

export default Editor;
