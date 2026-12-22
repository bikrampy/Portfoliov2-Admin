import { useEffect, useRef, useState } from "react";
import { useFormContext } from "../../hooks/useFormContext";
import { fileProblem, UPLOAD_KINDS, uploadFile } from "../../utils/uploads";
import Button from "../ui/Button";
import Message from "../ui/Message";
import "../../assets/css/Upload.css";

// Lets you choose a file and uploads it. `kind` is "image" or "pdf".
// `onUploaded` gets the new address.
const UploadButton = ({ kind, children, onUploaded }) => {
    const { setUploading } = useFormContext();
    const fileInputRef = useRef(null);
    const buttonRef = useRef(null);
    const uploadRef = useRef(null); // The running upload, to stop it.
    const [busy, setBusy] = useState(false);
    const [problem, setProblem] = useState("");

    // Leaving the form stops the upload.
    useEffect(() => () => uploadRef.current?.abort(), []);

    // Locking the form dropped the focus. Give it back after the upload.
    useEffect(() => {
        if (busy || !uploadRef.current) return;
        uploadRef.current = null;
        buttonRef.current.focus();
    }, [busy]);

    const upload = async (event) => {
        const [file] = event.target.files;
        // So choosing the same file again also counts as a change.
        event.target.value = "";
        if (!file) return;
        const wrong = fileProblem(file, kind);
        setProblem(wrong);
        if (wrong) return;

        const controller = new AbortController();
        uploadRef.current = controller;
        // The form is locked meanwhile, so nothing you type can get lost.
        setBusy(true);
        setUploading(true);
        let address = "";
        try {
            address = await uploadFile(file, kind, controller.signal);
        } catch (error) {
            if (!controller.signal.aborted) setProblem(error.message);
        }
        if (controller.signal.aborted) return;
        setBusy(false);
        setUploading(false);
        if (address) onUploaded(address);
    };

    return (
        <>
            <input
                ref={fileInputRef}
                type="file"
                accept={UPLOAD_KINDS[kind].types.join(",")}
                hidden
                onChange={upload}
            />
            <Button ref={buttonRef} onClick={() => fileInputRef.current.click()}>
                {busy ? "Uploading..." : children}
            </Button>
            {problem && <Message tone="error">{problem}</Message>}
        </>
    );
};

export default UploadButton;
