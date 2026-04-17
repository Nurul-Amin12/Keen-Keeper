
import { NavLink } from "react-router";

const ButtonNav = ({to, children})=> {
    return (
        <NavLink
            to={to} 
            className={({ isActive }) =>
                `btn  ${isActive && "text-white bg-[#244D3F]"}`
            }
        >
            {children}
        </NavLink>
    );
}

export default ButtonNav;