import { useEffect, useRef, useState } from "react";
import { useFormContext } from "../../hooks/useFormContext";
import {
    fileProblem,
    IMAGE_TYPES,
    previewUrl,
    uploadImage,
} from "../../utils/images";
import Button from "../ui/Button";
import Message from "../ui/Message";
import "../../assets/css/ImageInput.css";

// An image's preview, an upload button, and its address. Uploading fills in the
// address. You can also type one.
const ImageInput = ({ value, onChange, maxWidth, ...props }) => {
    const { setUploading } = useFormContext();
    const fileInputRef = useRef(null);
    const buttonRef = useRef(null);
    const uploadRef = useRef(null);
    const [busy, setBusy] = useState(false);
    const [problem, setProblem] = useState("");
    // The address whose preview couldn't be loaded.
    const [brokenUrl, setBrokenUrl] = useState("");

    const url = value && previewUrl(value);

    // Leaving the form stops the upload.
    useEffect(() => () => uploadRef.current?.abort(), []);

    const upload = async (event) => {
        const [file] = event.target.files;
        // So choosing the same file again also counts as a change.
        event.target.value = "";
        if (!file) return;
        const wrong = fileProblem(file);
        setProblem(wrong);
        if (wrong) return;

        const controller = new AbortController();
        uploadRef.current = controller;
        // The form is locked meanwhile, so nothing you type can get lost.
        setBusy(true);
        setUploading(true);
        let address = "";
        try {
            address = await uploadImage(file, maxWidth, controller.signal);
        } catch (error) {
            if (!controller.signal.aborted) setProblem(error.message);
        }
        if (controller.signal.aborted) return;
        setBusy(false);
        setUploading(false);
        if (address) onChange(address);
        // Locking the form dropped the focus, so give it back.
        requestAnimationFrame(() => buttonRef.current?.focus());
    };

    return (
        <div className="image-input">
            {url && url !== brokenUrl && (
                <img
                    className="image-preview"
                    src={url}
                    alt="Preview"
                    onError={() => setBrokenUrl(url)}
                />
            )}
            {url && url === brokenUrl && (
                <p className="field-hint">This image can't be shown.</p>
            )}
            <input
                ref={fileInputRef}
                type="file"
                accept={IMAGE_TYPES.join(",")}
                hidden
                onChange={upload}
            />
            <Button ref={buttonRef} onClick={() => fileInputRef.current.click()}>
                {busy ? "Uploading..." : "Upload image"}
            </Button>
            {problem && <Message tone="error">{problem}</Message>}
            <input
                type="text"
                className="input"
                value={value}
                onChange={(event) => onChange(event.target.value)}
                {...props}
            />
        </div>
    );
};

export default ImageInput;
