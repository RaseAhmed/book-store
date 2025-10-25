import React from 'react';
import { Link, } from 'react-router';
import AppCard from '../Components/AppCard';
import Banner from '../Components/Banner';
import useApps from '../Hooks/useApps';
import ImageLoader from '../Components/imageLoader';
import loaderImg from "../assets/logo.png";

const Home = () => {

    const { apps, loading,  } = useApps()
    const featuredApps = apps.slice(0, 8)
    return (

        

        <div>
            
            <Banner />
            <div className="mx-auto text-center my-10">
                <h1 className='font-bold text-[48px]'>Trending Books</h1>
                <p className='text-gray-500 mt-4'>Explore All Trending E-Books on the Market </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {loading ?(<div className="flex justify-center items-center min-h-screen text-5xl">
        L{" "}
        <ImageLoader
          className="loading loading-spinner w-2 text-center mx-auto"
          src={loaderImg}
          alt=""
        />
        ading...
      </div>):(
                    featuredApps.map(app => (
                        <AppCard key={app.id} app={app} />
                    ))

                )}
            </div>
            <div className='mx-auto text-center my-10'>
                <button className='bg-gradient-to-br from-[#632EE3] to-[#9F62F2] text-white px-6 py-2 rounded-lg font-semibold hover:opacity-90 transition duration-200  cursor-pointer'><Link to='/books'>Show All</Link></button>
            </div>
        </div>
    );
};

export default Home;