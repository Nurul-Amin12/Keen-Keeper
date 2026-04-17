import React, { useEffect, useState } from "react";
import { FadeLoader } from "react-spinners";
import useFriends from "../../hooks/useFriends";
import { Link } from "react-router";

const ShowAllCard = () => {

    const {friends, loading} = useFriends();

    return (
    <>
        { loading? 
            ( <FadeLoader /> ) :
            ( <div className="border-t pt-5 border-gray-300">
                <h2 className="font-bold text-2xl text-[#244D3F] mb-3 text-left">Your Friends</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                {
                    friends.map((friend,id)=> {
                        return (
                            <Link to={`/friendDetails/${friend.id}`} key={id} className="card shadow-2xl p-6 border-gray-200 border space-y-2 flex items-center transform transition duration-300 hover:scale-105 cursor-pointer">
                                <img className="rounded-full w-25" src={friend.picture} alt="picture" />
                                <h2 className="text-[#244D3F] font-bold text-2xl"> {friend.name} </h2>
                                <p className="text-[#64748B]"> {friend.days_since_contact}d ago </p>
                                <div className="flex flex-wrap gap-1.5">
                                    {
                                        friend.tags.map((tag, index) =>(
                                            <div key={index} className="badge bg-[#CBFADB]">{tag.toUpperCase()}</div>
                                        ))}
                                </div>
                                <div>
                                    { friend.status=== 'Overdue' && <div className="badge bg-[#EF4444] text-white">{friend.status}</div> }
                                    { friend.status=== 'Almost Due' && <div className="badge bg-[#EFAD44] text-white">{friend.status}</div> }
                                    { friend.status=== 'On-Track' && <div className="badge bg-[#244D3F] text-white">{friend.status}</div> }
                                </div>
                            </Link>
                        )
                    })
                }

                </div>
            </div> )
        }
    </>
    );
}

export default ShowAllCard;