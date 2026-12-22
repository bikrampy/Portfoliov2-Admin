import Button from "../ui/Button";
import Message from "../ui/Message";
import Editor from "./Editor";
import { useContent } from "../../hooks/useContent";
import { useLeaveWarning } from "../../hooks/useLeaveWarning";
import "../../assets/css/Dashboard.css";

const Dashboard = ({ user, onLogout }) => {
    const {
        status,
        content,
        error,
        importing,
        importContent,
        drafts,
        changePart,
        discardPart,
        savePart,
    } = useContent();
    const hasUnsaved = Object.keys(drafts).length > 0;
    useLeaveWarning(hasUnsaved);

    const logout = () => {
        if (
            !hasUnsaved ||
            window.confirm("Log out without saving your changes?")
        ) {
            onLogout();
        }
    };

    return (
        <div className="dashboard">
            <header className="dashboard-header">
                <h1 className="dashboard-title">Portfolio Admin</h1>
                <span className="dashboard-user">{user.email}</span>
                <Button onClick={logout}>Log out</Button>
            </header>
            <main>
                {status === "loading" && <Message>Loading content...</Message>}
                {status === "empty" && (
                    <>
                        <p>
                            Firestore is connected, but it has no content yet.
                            Import what your site shows now to get started.
                        </p>
                        <Button onClick={importContent} disabled={importing}>
                            {importing ? "Importing..." : "Import content"}
                        </Button>
                    </>
                )}
                {error && <Message tone="error">{error}</Message>}
                {status === "ready" && (
                    <Editor
                        content={content}
                        drafts={drafts}
                        onChange={changePart}
                        onDiscard={discardPart}
                        onSave={savePart}
                    />
                )}
            </main>
        </div>
    );
};

export default Dashboard;
