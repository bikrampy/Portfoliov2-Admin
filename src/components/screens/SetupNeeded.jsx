import Card from "../ui/Card";

const SetupNeeded = ({ missing }) => (
    <Card title="Setup needed">
        <p>
            Copy <code>.env.example</code> to <code>.env.local</code>, fill in
            the values below, then restart the admin panel. The steps are in{" "}
            <code>README.md</code>.
        </p>
        <ul>
            {missing.map((name) => (
                <li key={name}>
                    <code>{name}</code>
                </li>
            ))}
        </ul>
    </Card>
);

export default SetupNeeded;
