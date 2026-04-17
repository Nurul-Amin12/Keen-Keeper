import React, { useContext, useState } from "react";
import { useParams } from "react-router";
import useFriends from "../../hooks/useFriends";
import { FadeLoader } from "react-spinners";
import { HiOutlineBellSnooze } from "react-icons/hi2";
import { PiArchive } from "react-icons/pi";
import { RiDeleteBin6Line } from "react-icons/ri";
import SummaryCard from "../../components/homePage/SummaryCards";
import callImg from "../../assets/images/call.png"
import textImg from "../../assets/images/text.png"
import videoImg from "../../assets/images/video.png"
import { ContractsContext } from "../../context/ContractsProvider";
import { toast } from "react-toastify";

const FriendDetails = () => {

    const {id} = useParams();
    const {friends, loading} = useFriends();

    const expectedFriend = friends.find((friend) => friend.id == id);
    console.log(expectedFriend,'friend');

    const {contracts , setContracts} = useContext(ContractsContext)

    const handleContracts = (contractImg, contractType) => {
        const now = new Date();
        // Custom format: Month Day, Year
        const options = { year: "numeric", month: "long", day: "numeric", hour: "numeric", minute: "numeric", hour12: true };
        const formattedDate = now.toLocaleDateString("en-US", options);

        const contractFriend = {
            icon: contractImg,
            name: expectedFriend.name,
            type: contractType,
            time: formattedDate
        }
        setContracts([...contracts, contractFriend]);

        toast.success(`${contractType} to ${expectedFriend.name}`)
    }

    return (
    <div className="w-[80%] mx-auto py-20">
        { loading? 
            ( <div className="flex items-center justify-center my-30" > 
                <FadeLoader /> 
                </div>
            ) 
            
            :
            ( <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-5">
                
                <div className="flex flex-col justify-between gap-2">

                    <div className="card shadow-lg border-gray-200 border p-6 space-y-2 flex items-center">
                        <img className="rounded-full w-25" src={expectedFriend.picture} alt="picture" />
                        <h2 className="text-[#244D3F] font-bold text-2xl"> {expectedFriend.name} </h2>
                        <div>
                            { expectedFriend.status=== 'Overdue' && <div className="badge bg-[#EF4444] text-white">{expectedFriend.status}</div> }
                            { expectedFriend.status=== 'Almost Due' && <div className="badge bg-[#EFAD44] text-white">{expectedFriend.status}</div> }
                            { expectedFriend.status=== 'On-Track' && <div className="badge bg-[#244D3F] text-white">{expectedFriend.status}</div> }
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                            {
                                expectedFriend.tags.map((tag, index) =>(
                                    <div key={index} className="badge bg-[#CBFADB]">{tag.toUpperCase()}</div>
                                ))}
                        </div>
                        <p className="text-[#64748B] text-center"> {expectedFriend.bio} </p>
                        <p className="text-[#64748B] text-center">Preferred: <a href={expectedFriend.email}>Email</a> </p>
                    </div>

                    <button className="btn flex gap-1 items-center font-bold w-full"><HiOutlineBellSnooze /> Snooze 2 Weeks </button>
                    <button className="btn flex gap-1 items-center font-bold w-full"><PiArchive /> Archive </button>
                    <button className="btn flex gap-1 items-center font-bold w-full text-red-500"><RiDeleteBin6Line /> Delete </button>

                </div>

                <div className="space-y-5">
                    <div className="grid grid-cols-3 gap-5">
                        <SummaryCard count={expectedFriend.days_since_contact} about="Days Since Contact" />
                        <SummaryCard count={expectedFriend.goal} about="Goal (Days)" />
                        <SummaryCard count={expectedFriend.next_due_date} about="Next Due" />
                    </div>
                    
                    <div className="card shadow-lg border-gray-200 border p-10 flex-row justify-between">
                        <div className=" space-y-3">
                            <h2 className="text-[#244D3F] font-bold text-2xl"> Relationship Goal </h2>
                            <p className="text-[#64748B]"> Connected every <b>30 days</b> </p>
                        </div>
                        <button className="btn"> Edit </button>
                    </div>

                    <div className="card shadow-lg border-gray-200 border p-6 flex-col justify-between gap-5">
                            <h2 className="text-[#244D3F] font-bold text-2xl"> Quick Chick-In </h2>
                        <div className="grid grid-cols-3 gap-3">
                            <button className="btn flex flex-col p-11" onClick={()=>handleContracts("callImg", "Call")} > <img src={callImg} /> <p>Call</p> </button>
                            <button className="btn flex flex-col p-11" onClick={()=>handleContracts("textImg", "Text")} > <img src={textImg} /> <p>Text</p> </button>
                            <button className="btn flex flex-col p-11" onClick={()=>handleContracts("videoImg", "Video")} > <img src={videoImg}  /> <p>Video</p> </button>
                        </div>
                    </div>
                
                </div>
                
            </div> )
        }
    </div>  
    );
}

export default FriendDetails;