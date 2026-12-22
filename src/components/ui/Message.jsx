import "../../assets/css/Message.css";

// A short status line. Use tone="error" for problems.
const Message = ({ tone = "info", children }) => (
    <p
        className={`message message-${tone}`}
        role={tone === "error" ? "alert" : "status"}
    >
        {children}
    </p>
);

export default Message;
