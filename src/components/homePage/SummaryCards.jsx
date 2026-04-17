import React from "react";

const SummaryCard = ({count,about}) => {
    return (
        <div className="card shadow-lg border-gray-200 border p-6">
            <h2 className="text-[#244D3F] font-bold text-2xl"> {count} </h2>
            <p className="text-[#64748B]"> {about} </p>
        </div>
    );
}

export default SummaryCard;