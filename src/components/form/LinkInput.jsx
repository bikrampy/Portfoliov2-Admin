import { previewUrl } from "../../utils/uploads";
import UploadButton from "./UploadButton";
import "../../assets/css/Upload.css";

// The address of a link. When it is empty or already a PDF (your resume), you
// can also upload a PDF, which fills in the address.
const LinkInput = ({ value, onChange, ...props }) => {
    const isPdf = /\.pdf$/i.test(value.trim());
    const url = isPdf && previewUrl(value.trim());

    return (
        <div className="upload">
            {(isPdf || value === "") && (
                <UploadButton kind="pdf" onUploaded={onChange}>
                    Upload PDF
                </UploadButton>
            )}
            {url && (
                <a
                    className="upload-open"
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                >
                    Open PDF
                </a>
            )}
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

export default LinkInput;
