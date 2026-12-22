import { isAdmin, missingSettings } from "./firebase";
import { useAuth } from "./hooks/useAuth";
import SetupNeeded from "./components/screens/SetupNeeded";
import Login from "./components/screens/Login";
import NotAdmin from "./components/screens/NotAdmin";
import Dashboard from "./components/screens/Dashboard";
import Message from "./components/ui/Message";

const AuthenticatedApp = () => {
    const { user, loading, error, login, logout } = useAuth();

    if (loading) return <Message>Loading...</Message>;
    if (!user) return <Login onLogin={login} error={error} />;
    if (!isAdmin(user)) return <NotAdmin user={user} onLogout={logout} />;
    return <Dashboard user={user} onLogout={logout} />;
};

const App = () =>
    missingSettings.length > 0 ? (
        <SetupNeeded missing={missingSettings} />
    ) : (
        <AuthenticatedApp />
    );

export default App;
