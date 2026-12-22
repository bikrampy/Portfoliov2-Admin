import "../../assets/css/Card.css";

// The centred box used by the screens you see before the dashboard.
const Card = ({ title, children }) => (
    <main className="card">
        <h1 className="card-title">{title}</h1>
        {children}
    </main>
);

export default Card;
