import Button from "../ui/Button";
import Message from "../ui/Message";
import ContentOverview from "../ui/ContentOverview";
import { useContent } from "../../hooks/useContent";
import "../../assets/css/Dashboard.css";

const Dashboard = ({ user, onLogout }) => {
    const { status, content, error, importing, importContent } = useContent();

    return (
        <div className="dashboard">
            <header className="dashboard-header">
                <h1 className="dashboard-title">Portfolio Admin</h1>
                <span className="dashboard-user">{user.email}</span>
                <Button onClick={onLogout}>Log out</Button>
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
                {status === "ready" && <ContentOverview content={content} />}
                {error && <Message tone="error">{error}</Message>}
            </main>
        </div>
    );
};

export default Dashboard;
