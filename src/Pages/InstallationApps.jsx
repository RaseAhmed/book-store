import React from "react";
import { AiFillStar } from "react-icons/ai";
import { FaBookmark } from "react-icons/fa"; // ✅ changed icon

const InstallationApps = ({ app, handleUninstallApp }) => {
  if (!app) return null;

  return (
    <div>
      <div
        key={app.id}
        className="bg-white rounded-md shadow-sm border border-gray-100 flex justify-between items-center p-4 sm:p-5 hover:shadow transition"
      >
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-md flex-shrink-0 overflow-hidden">
            <img
              src={app.image || "/fallback-image.png"} // fallback if image missing
              alt={app.title || "App Image"}
              className="object-cover w-full h-full"
            />
          </div>

          <div>
            <h3 className="text-gray-800 font-medium text-sm sm:text-base md:text-lg">
              {app.title}
            </h3>

            <div className="flex flex-col md:flex-row items-center gap-3 mt-1 text-sm sm:text-base">
              <div className="flex items-center gap-1 text-green-600">
                {/* ✅ changed download icon to bookmark */}
                <FaBookmark className="w-4 h-4" />
                <span className="text-gray-800 text-xs md:text-base">
                  {app.downloads}
                </span>
              </div>

              <div className="items-center gap-1 text-yellow-500 hidden md:flex">
                <AiFillStar className="w-4 h-4" />
                <span className="text-gray-800 text-xs md:text-base">
                  {app.ratingAvg}
                </span>
              </div>

              <span className="text-gray-500 text-xs md:text-base">
                {app.size} MB
              </span>
            </div>
          </div>
        </div>

        <button
          onClick={() => handleUninstallApp(app.id)}
          className="mt-3 sm:mt-0 btn btn-secondary"
        >
          Unmark
        </button>
      </div>
    </div>
  );
};

export default InstallationApps;
