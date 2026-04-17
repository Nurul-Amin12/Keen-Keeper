import React from "react";
import { Link } from "react-router";

const NotFoundPage = () => {
    return (
    <>
        <div className="bg-amber-50">

        <div className="text-center mt-20 space-y-7 p-10">
            <h1 className="font-bold text-3xl text-red-500">404 - Page Not Found</h1>
            <p className="text-gray-500">The page you are looking for dose not exist.</p>
            <Link to={'/'} >
                <button className="btn bg-[#244D3F] text-white">Go Back Home</button>
            </Link>
        </div>
        </div>
    </>
    );
}

export default NotFoundPage;