import { GenIcon } from "react-icons/lib";

// Draws an icon from its saved drawing (see utils/iconData.js).
const Icon = ({ icon, ...props }) => GenIcon(icon)(props);

export default Icon;
