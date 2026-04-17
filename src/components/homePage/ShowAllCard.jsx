import React, { useEffect, useState } from "react";

const ShowAllCard = () => {

    const [friends, setFriends] = useState([]);

    useEffect(()=> {
        const fetchData = async () => {
            const res = await fetch("/data.json");
            const data = await res.json();
            console.log(data);
            setFriends(data);
        };
        fetchData();
    }, []);

    console.log(friends, 'Friends');

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

            {
                friends.map((friend,id)=> {
                    return (
                        <div className="card shadow-2xl p-6 space-y-2 flex items-center transform transition duration-300 hover:scale-105 cursor-pointer">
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
                        </div>
                    )
                })
            }

        </div>
    );
}

export default ShowAllCard;