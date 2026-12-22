import { useState } from "react";
import { previewUrl, withMaxWidth } from "../../utils/uploads";
import UploadButton from "./UploadButton";
import "../../assets/css/Upload.css";

// An image's preview, an upload button, and its address. Uploading fills in the
// address. You can also type one.
const ImageInput = ({ value, onChange, maxWidth, ...props }) => {
    // The address whose preview couldn't be loaded.
    const [brokenUrl, setBrokenUrl] = useState("");
    const url = value && previewUrl(value);

    return (
        <div className="upload">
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
            <UploadButton
                kind="image"
                onUploaded={(address) => onChange(withMaxWidth(address, maxWidth))}
            >
                Upload image
            </UploadButton>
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
