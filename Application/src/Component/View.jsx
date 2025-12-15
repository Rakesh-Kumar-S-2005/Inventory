import React from "react"; 
import StaticCard from "./Cards/StaticCard";
import { useSelector,useDispatch} from "react-redux";
import { useEffect } from "react";
import { fecthProducts } from "./Data/slice";
function View() {  
    const dispatch = useDispatch();
    useEffect(() => { 
        dispatch(fecthProducts());
    }  
    ,[])
    const {products,loading} = useSelector((state) => state.product);
    if(loading && products === undefined) {
        console.log("Loading");
        return( <div className="flex justify-center items-center h-screen">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500"></div>
            Loading...
        </div>  )
    }

    return(<div className="flex flex-col  min-h-screen overflow-hidden subpixel-antialiased">
     {/* <h1 className="sticky w-fit text-3xl font-extrabold tracking-wide rounded-xl bg-gradient-to-r from-purple-500 via-pink-400 to-orange-300 text-white shadow-lg px-8 py-4 mx-4 text-center drop-shadow-lg border-2 border-white">View Items</h1> */}
    {Object.values(products).map((e)=>
        {return <StaticCard id={e.id} img={e.img} content={e.content} price={e.price} quantity={e.quantity}/>}
        )
}
    </div>
)
}
export default View;