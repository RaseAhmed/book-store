import React, { useState } from 'react';
import useApps from '../Hooks/useApps';
import AppCard from '../Components/AppCard';
import ImageLoader from '../Components/imageLoader';
import loaderImg from "../assets/logo.png";

const Apps = () => {
    const { apps , loading} = useApps()
    const [search, setSearch] = useState('')
   const term = search.trim().toLocaleLowerCase();

    const searchApps = term
  ? apps.filter(app => app.title.toLocaleLowerCase().includes(term))
  : apps;
    
   console.log(searchApps)
    return (
        <div>
          
            <div className="mx-auto text-center my-10">
                <h1 className='font-bold text-[48px]'>Our All Books</h1>
                <p className='text-gray-500 mt-4'>Explore All books on the Market . We Publish for Millions</p>
            </div>
            <div className='flex justify-between py-5 items-center mx-16'>
                <p className='text-xl'>({searchApps.length})Books Found</p>
                <input value={search} onChange={(e) => setSearch(e.target.value)} type="search" placeholder="Search Books" className="input" />


            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
               
                {
                    loading ?(<div className="flex justify-center items-center min-h-screen text-5xl">
        L{" "}
        <ImageLoader
          className="loading loading-spinner w-2 text-center mx-auto"
          src={loaderImg}
          alt=""
        />
        ading...
      </div>):(
                    searchApps.map(app => (
                        <AppCard key={app.id} app={app} />
                    ))

              )  }
            </div>
        </div>
    );
};

export default Apps;