import React, { useEffect } from "react";
import { Link } from "react-router";
import SummaryCard from "./SummaryCards";
import ShowAllCard from "./ShowAllCard";

const CloseFriends = () => {
    
    return (
        <div className="flex flex-col justify-center text-center  items-center w-[80%] mx-auto px-6 space-y-7 py-15">
            <div className="flex flex-col justify-center text-center items-center space-y-5">

                <div className="flex items-center justify-center gap-3 mb-6">
                    <h2 className="text-5xl font-bold tracking-tighter"> Friends to keep close in your life </h2>
                </div>

                <p className="text-zinc-400 text-lg text-center max-w-lg">
                    Your personal shelf of meaningful connections. Browse, tend, and nurture the relationships that matter most.

                </p>

                <Link to={'/'} >
                    <button className="btn bg-[#244D3F] text-white">+ Add a Friend</button>
                </Link>

            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                <SummaryCard count='8' about="Total Friends" />
                <SummaryCard count='3' about="On Track" />
                <SummaryCard count='2' about="Need Attention" />
                <SummaryCard count='12' about="Interaction This Month" />
            </div>

            <div className="my-10">
                <ShowAllCard />
            </div>
        </div>
    );
}

export default CloseFriends;