import { FaGoogle } from "react-icons/fa";
import Button from "../ui/Button";
import Card from "../ui/Card";
import Message from "../ui/Message";

const Login = ({ onLogin, error }) => (
    <Card title="Portfolio Admin">
        <p>Log in to edit your portfolio.</p>
        <Button onClick={onLogin}>
            <FaGoogle aria-hidden="true" /> Log in with Google
        </Button>
        {error && <Message tone="error">{error}</Message>}
    </Card>
);

export default Login;
