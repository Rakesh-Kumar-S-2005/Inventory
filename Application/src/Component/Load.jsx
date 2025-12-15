import React from "react";
import DynamicCard from './Cards/DynamicCard';
import { useSelector } from 'react-redux';
import Icon from "../assets/Icon.png";
import { useNavigate } from "react-router-dom";
import {fecthProducts} from "./Data/slice";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
function Load() {   
    const navi=useNavigate();
    const navigate_ = () => {
        navi('/update');
    }
        const {products,loading} = useSelector((state) => state.product);
        // console.log(products);
    const dispatch = useDispatch();
    useEffect(()=>{
        dispatch(fecthProducts());
    },[])
    if(loading && products === undefined) {
    console.log("Loading");
        return( <div className="flex justify-center items-center h-screen">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500"></div>
            Loading...
        </div>  )
        }
        else
        {
            console.log("products",products);
    return(
    <div className="flex flex-col  min-h-screen overflow-hidden subpixel-antialiased">
        {/* <li> */}
     {/* <h1 className="sticky w-fit text-3xl font-extrabold tracking-wide rounded-xl bg-gradient-to-r from-purple-500 via-pink-400 to-orange-300 text-white shadow-lg px-8 py-4 mx-4 text-center drop-shadow-lg border-2 border-white">View Items</h1> */}
    {Object.values(products).map((e)=>
        {return <DynamicCard id={e.id} img={e.img} content={e.content} price={e.price} quantity={e.quantity}/>}
        )}
    
    

<button onClick={navigate_}><div className="flex border-2 bg-white hover:bg-slate-300 duration-300 ease-out border-dashed justify-center items-center text-2xl font-bold text-gray-800 rounded-lg shadow-lg px-8 py-4 m-4">
    Add new Stocks <img src={Icon} alt="icon" 
     className="inline px-2 h-8 align-middle" />
</div></button>

    </div>

)}
}
export default Load;    