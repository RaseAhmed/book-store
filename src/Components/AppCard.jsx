import React from 'react';
import { FaBookmark, FaStar } from 'react-icons/fa'; 
import { Link } from 'react-router';

const AppCard = ({ app }) => {
    const { image, title, ratingAvg, downloads, id } = app;

    return (
        <div className="py-5">
            <div className="p-4">
                <Link
                    to={`/apps-details/${id}`}
                    className="p-8 max-w-lg border border-indigo-300 rounded-2xl hover:shadow-xl hover:shadow-indigo-50 flex flex-col items-center transition-all duration-200"
                >
                    <img src={image} alt={title} className="w-32 h-32 object-contain" />

                    <div className="mt-8 text-center w-full">
                        <h4 className="font-bold text-xl mb-4">{title}</h4>

                        <div className="flex justify-between items-center w-full text-gray-600 px-2">
                            <div className="flex items-center gap-2">
                                <FaBookmark className="text-indigo-500" />
                                <span>{downloads}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <FaStar className="text-yellow-500" />
                                <span>{ratingAvg}</span>
                            </div>
                        </div>
                    </div>
                </Link>
            </div>
        </div>
    );
};

export default AppCard;
