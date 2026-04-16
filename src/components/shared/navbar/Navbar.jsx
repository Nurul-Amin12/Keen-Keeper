import React from "react";
// import logoImg from "../../../src/assets/images/logo.png";
import logoImg from "../../../assets/images/logo.png"; 
import { MdOutlineHome } from "react-icons/md";
import { RiTimeLine } from "react-icons/ri";
import { ImStatsDots } from "react-icons/im";

const Navbar = () => {
    return (
    <> 
        <div className="bg-base-200 shadow">
            <div className="w-[90%] mx-auto flex py-3 justify-between">
                <img src={logoImg} alt="Logo" />
                <div className="flex gap-3">
                    <button className="btn"> <MdOutlineHome /> Home </button>
                    <button className="btn"> <RiTimeLine /> Timeline </button>
                    <button className="btn"> <ImStatsDots /> Stats </button>
                </div>
            </div>
        </div>
    </>    
    );
}

export default Navbar;