import Button from "../ui/Button";
import Card from "../ui/Card";

// Shown to any account that isn't the admin. The first time you log in, this
// is also where you find your own user ID.
const NotAdmin = ({ user, onLogout }) => (
    <Card title="This account can't edit the portfolio">
        <p>You're logged in as {user.email}.</p>
        <p>Setting up for the first time? This is your user ID:</p>
        <p>
            <code>{user.uid}</code>
        </p>
        <p>
            Put it in <code>.env.local</code> as <code>VITE_ADMIN_UID</code>{" "}
            and in <code>firestore.rules</code>, then restart the admin panel.
        </p>
        <Button onClick={onLogout}>Log out</Button>
    </Card>
);

export default NotAdmin;
