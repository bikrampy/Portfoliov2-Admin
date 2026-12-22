import { useEffect, useRef, useState } from "react";
import { FormContext } from "../../hooks/useFormContext";
import { cleanForm } from "../../utils/fields";
import { usedLinksMessage, validateForm } from "../../utils/validate";
import Button from "../ui/Button";
import Message from "../ui/Message";
import Field from "./Field";
import "../../assets/css/SectionForm.css";

// The edit form of one part of the content (see data/forms.js).
const SectionForm = ({ form, content, draft, onChange, onDiscard, onSave }) => {
    const { id, title, field } = form;
    const value = draft ?? content[id];
    const hasChanges = draft !== undefined;

    const formRef = useRef(null);
    // Mistakes are only shown after the first attempt to save. From then on
    // they update while you type.
    const [showErrors, setShowErrors] = useState(false);
    const [attempts, setAttempts] = useState(0);
    const [saving, setSaving] = useState(false);
    const [uploading, setUploading] = useState(false);
    const locked = saving || uploading;
    const [saveError, setSaveError] = useState("");
    const [saved, setSaved] = useState(false);

    const context = { socialLinks: content.socialLinks };
    const cleaned = cleanForm(field, value);
    const errors = showErrors ? validateForm(field, cleaned, context) : {};
    const hasErrors = Object.keys(errors).length > 0;

    // After a failed attempt, go to the first mistake.
    useEffect(() => {
        if (attempts > 0) {
            formRef.current.querySelector('[aria-invalid="true"]')?.focus();
        }
    }, [attempts]);

    const change = (next) => {
        setSaved(false);
        setSaveError("");
        onChange(id, next);
    };

    const discard = () => {
        setShowErrors(false);
        setSaveError("");
        onDiscard(id);
    };

    const save = async (event) => {
        event.preventDefault();
        if (Object.keys(validateForm(field, cleaned, context)).length > 0) {
            setShowErrors(true);
            setAttempts((count) => count + 1);
            return;
        }
        const problem =
            id === "socialLinks" ? usedLinksMessage(content, cleaned) : "";
        if (problem) {
            setSaveError(problem);
            return;
        }
        setSaving(true);
        setSaveError("");
        const error = await onSave(id, cleaned);
        setSaving(false);
        setSaveError(error);
        setSaved(!error);
        if (!error) setShowErrors(false);
    };

    return (
        <form ref={formRef} onSubmit={save} noValidate>
            <h2 className="form-title">{title}</h2>
            <FormContext
                value={{ errors, socialLinks: content.socialLinks, setUploading }}
            >
                <fieldset className="form-fields" disabled={locked}>
                    <Field field={field} value={value} onChange={change} path="" />
                </fieldset>
            </FormContext>
            <div className="form-bar">
                <Button type="submit" disabled={!hasChanges || locked}>
                    {saving ? "Saving..." : "Save"}
                </Button>
                <Button onClick={discard} disabled={!hasChanges || locked}>
                    Discard changes
                </Button>
                {hasErrors && (
                    <Message tone="error">
                        Fix the marked fields, then save again.
                    </Message>
                )}
                {saveError && <Message tone="error">{saveError}</Message>}
                {uploading && <Message>Uploading the image...</Message>}
                {saved && !hasChanges && <Message>Saved.</Message>}
                {hasChanges && !hasErrors && !saveError && !locked && (
                    <Message>You have unsaved changes.</Message>
                )}
            </div>
        </form>
    );
};

export default SectionForm;
