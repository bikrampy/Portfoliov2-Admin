import "../../assets/css/Button.css";

const Button = ({ children, ...props }) => (
    <button type="button" className="btn" {...props}>
        {children}
    </button>
);

export default Button;
