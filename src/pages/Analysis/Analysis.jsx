import React, { useState, useContext } from "react";
import { ContractsContext } from "../../context/ContractsProvider";
import callImg from "../../assets/images/call.png";
import textImg from "../../assets/images/text.png";
import videoImg from "../../assets/images/video.png";
import { Legend, Pie, PieChart, Tooltip } from "recharts";

const Analysis = () => {
  const { contracts } = useContext(ContractsContext);

  const callCount = contracts.filter(call=> call.type === "Call").length;
  const textCount = contracts.filter(text=> text.type === "Text").length;
  const videoCount = contracts.filter(video=> video.type === "Video").length;

  const data = [
  { name: 'Call', value: callCount, fill: '#0088FE' },
  { name: 'Text', value: textCount, fill: '#00C49F' },
  { name: 'Video', value: videoCount, fill: '#FFBB28' },
];

  return (
    <div className="w-[80%] mx-auto my-15">

        <h2 className="font-bold text-2xl text-[#244D3F] mb-3">Friendship Analytics</h2>
       
        <div className="my-5 space-y-3 py-5 px-5 border-gray-200 border shadow">
            <p className="font-semibold">By Interaction Type</p>

            { contracts.length > 0 ?
                (
                <div className="flex justify-center">
                    <PieChart style={{ width: '100%', maxWidth: '500px', maxHeight: '80vh', aspectRatio: 1 }} responsive>
                        <Pie
                            data={data}
                            innerRadius="80%"
                            outerRadius="100%"
                            // Corner radius is the rounded edge of each pie slice
                            cornerRadius="50%"
                            fill="#8884d8"
                            // padding angle is the gap between each pie slice
                            paddingAngle={5}
                            dataKey="value"
                            isAnimationActive={true}
                        />
                        
                        <Legend />
                        <Tooltip />
                    </PieChart>
                </div>)
            :
            (
                <div className="my-5 space-y-3 py-30 px-5 bg-amber-50 border-gray-300 border shadow">
                    <h2 className="text-4xl font-bold text-yellow-400 text-center"> Does not have sufficient data... </h2>
                </div>
            )
            }


                
        </div>
          
    </div>

  );
};

export default Analysis;