import React from "react";
import logoImg from "../../../assets/images/logo.png"; 
import { MdOutlineHome } from "react-icons/md";
import { RiTimeLine } from "react-icons/ri";
import { ImStatsDots } from "react-icons/im";
import { Link } from "react-router";
import ButtonNav from "./ButtonNav";

const Navbar = () => {
    return (
    <> 
        <div className="shadow-lg border border-b-gray-300">
            <div className="w-[90%] mx-auto flex py-3 justify-between">
                <img src={logoImg} alt="Logo" />
                <div className="flex gap-3">
                    <ButtonNav to={'/'}>
                        <button className="flex items-center gap-1"> <MdOutlineHome /> Home </button>
                    </ButtonNav>
                    <ButtonNav to={'/timeline'}>
                        <button className="flex items-center gap-1"  > <RiTimeLine /> Timeline </button>
                    </ButtonNav>
                    <ButtonNav to={"/analysis"}>
                        <button className="flex items-center gap-1" > <ImStatsDots /> Stats </button>
                    </ButtonNav>
                </div>
            </div>
        </div>
    </>    
    );
}

export default Navbar;