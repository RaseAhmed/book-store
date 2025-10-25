import React, { useEffect, useState } from "react";
import useApps from "../Hooks/useApps";
import InstallationApps from "./InstallationApps";
import { getStoredInstalledApps, removeInstalledLS } from "../Utility/Add";
import loaderImg from "../assets/logo.png";
import ImageLoader from "../Pages/InstallationApps";
const Installation = () => {
  const { apps, loading } = useApps();
  const [installedApps, setInstalledApps] = useState([]);
  useEffect(() => {
    const storedApps = getStoredInstalledApps();
    const myApps = apps.filter((app) => storedApps.includes(app.id));
    setInstalledApps(myApps);
  }, [apps]);
  const [sort, setSort] = useState("");

  
  const handleSort = (type) => {
    const sortedList = [...installedApps];
    setSort(type);
    if (type === "High") {
      sortedList.sort((a, b) => b.size - a.size);
    } else if (type === "Low") {
      sortedList.sort((a, b) => a.size - b.size);
    }
    setInstalledApps(sortedList);
  };

  
  const handleUninstallApp = (id) => {
    removeInstalledLS(id);
    setInstalledApps((prevList) => prevList.filter((app) => app.id !== id));
  };


  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen text-5xl">
        L{" "}
        <ImageLoader
          className="loading loading-spinner w-2"
          src={loaderImg}
          alt=""
        />
        ading...
      </div>
    );
  }
  return (
    <div className="bg-gray-50 min-h-screen py-8 px-4 sm:px-6 lg:px-12">
      <div className="container mx-auto">
       
        <div className="flex flex-col md:flex-row justify-between items-center mb-6 ">
          <div className="mx-auto">
            <h2
              className="text-center text-xl md:text-2xl lg:text-4xl font-bold py-3
            "
            >
             My Bookmarks
            </h2>
            <p className="text-gray-500 text-sm sm:text-base text-center w-full md:w-3/4 lg:w-2/3 mx-auto">
              "Discover all your bookmarked books and stay updated with the latest trending titles written by our amazing authors. Manage, explore, and enjoy your reading collection effortlessly!"
            </p>
          </div>
        </div>

    
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-4">
            {installedApps.length} Apps Found
          </h2>

         
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn m-1">
              Sort By: {sort ? sort : "Select"}
            </div>
            <ul
              tabIndex={0}
              className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm"
            >
              <li>
                <button onClick={() => handleSort("High")}>High - Low </button>
              </li>
              <li>
                <button onClick={() => handleSort("Low")}>Low - High</button>
              </li>
            </ul>
          </div>
        </div>

        
        <div className="space-y-4">
          {installedApps.map((app) => (
            <InstallationApps
              handleUninstallApp={handleUninstallApp}
              key={app.id}
              app={app}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Installation;