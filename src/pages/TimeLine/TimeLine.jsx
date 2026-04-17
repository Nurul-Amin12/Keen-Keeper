// import React, { useContext } from "react";
// import { ContractsContext } from "../../context/ContractsProvider";
// import callImg from "../../assets/images/call.png"
// import textImg from "../../assets/images/text.png"
// import videoImg from "../../assets/images/video.png"

// const TimeLine = () => {
//   const {contracts , setContracts} = useContext(ContractsContext);
//   console.log(contracts , "contextData");

//   return (
//     <div className="bg-base-200">
//         <div className="w-[80%] mx-auto py-20 space-y-4">

//             <h2 className="font-bold text-2xl text-[#244D3F]">Timeline</h2>

//             <select defaultValue="Filter Timeline" className="select w-50">
//                 <option disabled={true}>Filter Timeline</option>
//                 <option className="font-semibold">Call</option>
//                 <option className="font-semibold">Text</option>
//                 <option className="font-semibold">Video</option>
//             </select>

//             <div className="my-5 space-y-3 py-15 px-5 border-gray-300 border shadow">
//                 {
//                     contracts.map((contract, id) =>{
//                         return (<div className="card bg-white shadow-lg flex-row items-center gap-5 p-5  transform transition duration-300 hover:scale-101 cursor-pointer" key={id}>
//                             {contract.icon == "callImg" && <img className="w-10" src={callImg} />}
//                             {contract.icon == "textImg" && <img className="w-10" src={textImg} />}
//                             {contract.icon == "videoImg" && <img className="w-10" src={videoImg} />}
//                             <div>
//                                 <p><b>{contract.type}</b> with {contract.name}</p>
//                                 <p>{contract.time}</p>
//                             </div>
//                         </div>)
//                     })
//                 }
//             </div>
//         </div>
//     </div>
//   );
// };

// export default TimeLine;

import React, { useState, useContext } from "react";
import { ContractsContext } from "../../context/ContractsProvider";
import callImg from "../../assets/images/call.png";
import textImg from "../../assets/images/text.png";
import videoImg from "../../assets/images/video.png";

const TimelineFilter = () => {
  const { contracts } = useContext(ContractsContext);
  const [filter, setFilter] = useState("All");

  // Filtered contracts
  const filteredContracts = filter === "All" 
    ? contracts 
    : contracts.filter(contract => contract.type === filter);

  return (
    <div className="w-[80%] mx-auto my-15">

        <select value={filter} onChange={(e) => setFilter(e.target.value)} className="select w-50">
            <option disabled>Filter Timeline</option>
            <option value="All">All</option>
            <option value="Call" className="font-semibold">Call</option>
            <option value="Text" className="font-semibold">Text</option>
            <option value="Video" className="font-semibold">Video</option>
        </select>
        {console.log(filteredContracts.length)}
        { filteredContracts.length ? 
            <div className="my-5 space-y-3 py-15 px-5 border-gray-300 border shadow">
                    {filteredContracts.map((contract, id) => (
                        <div className="card bg-white shadow-lg border border-gray-200 flex-row items-center gap-5 p-5 transform transition duration-300 hover:scale-101 cursor-pointer" key={id}>
                            {contract.icon === "callImg" && <img className="w-10" src={callImg} />}
                            {contract.icon === "textImg" && <img className="w-10" src={textImg} />}
                            {contract.icon === "videoImg" && <img className="w-10" src={videoImg} />}
                            <div>
                            <p><b>{contract.type}</b> with {contract.name}</p>
                            <p>{contract.time}</p>
                            </div>
                    </div>
                    ))}
            </div>
            :
            <div className="my-5 space-y-3 py-30 px-5 bg-amber-50 border-gray-300 border shadow">
                <h2 className="text-4xl font-bold text-yellow-400 text-center"> Is not Available.. </h2>
            </div>
        }
    </div>
  );
};

export default TimelineFilter;

