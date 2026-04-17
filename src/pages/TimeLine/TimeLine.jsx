import React, { useContext } from "react";
import { ContractsContext } from "../../context/ContractsProvider";
import callImg from "../../assets/images/call.png"
import textImg from "../../assets/images/text.png"
import videoImg from "../../assets/images/video.png"

const TimeLine = () => {
  const {contracts , setContracts} = useContext(ContractsContext);
  console.log(contracts , "contextData");

  return (
    <div className="bg-base-200">
        <div className="w-[80%] mx-auto py-20">

            <h2 className="font-bold text-2xl text-[#244D3F]">Timeline</h2>

            <div className="my-5 space-y-3 py-15 px-5 border-gray-300 border shadow">
                {
                    contracts.map((contract, id) =>{
                        return (<div className="card bg-white shadow-lg flex-row items-center gap-5 p-5  transform transition duration-300 hover:scale-101 cursor-pointer" key={id}>
                            {contract.icon == "callImg" && <img className="w-10" src={callImg} />}
                            {contract.icon == "textImg" && <img className="w-10" src={textImg} />}
                            {contract.icon == "videoImg" && <img className="w-10" src={videoImg} />}
                            <div>
                                <p><b>{contract.type}</b> with {contract.name}</p>
                                <p>{contract.time}</p>
                            </div>
                        </div>)
                    })
                }
            </div>
        </div>
    </div>
  );
};

export default TimeLine;
