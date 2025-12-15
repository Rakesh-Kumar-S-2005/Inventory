import React from "react";
import{ Link } from "react-router-dom";
// import "./Css/Home.css"; // Assuming you have a CSS file for styling
function Home() {
    return(<>
    <div className="text-black rounded-xl bg-white shadow-lg/30 flex m-4 p-4 ">
        <div>
        <div className=" subpixel-antialiased text-2xl font-mono p-4">
         <strong className=" text-4xl">Want to view your stocks? 👀</strong><br /><br />
    Check your current stock holdings and review detailed information about each stock in your portfolio. 
    Stay updated with the latest prices and performance to make informed decisions about your investments.
    <br></br>
    </div>
        <Link className="rounded border-2 border-purple-500  bg-linear-65 from-purple-400 to-white-100 p-2 m-4 inset-shadow-sm inset-shadow-lg" to="/View">View your stocks 🏪</Link>
</div>
 
    <br></br>
    <div className="">
        <img src="https://png.pngtree.com/png-vector/20240612/ourmid/pngtree-warehouse-workers-check-the-inventory-levels-of-items-on-the-shelves-png-image_12700434.png"></img>
    </div>
    </div>

    <div className="grid-cols-2 grid gap-1 justify-between ">
        <div className="rounded-xl text-black bg-white shadow-lg/30 m-4 p-5  ">
            <h1 className="subpixel-antialiased text-2xl font-mono m-4">
                <strong className=" text-4xl">Ready to sell your stock?🤑</strong><br></br>
                <br></br>
                 Enter the details of the stock you wish to sell, including the quantity and price. 
        Review your information carefully before submitting your sale. Once confirmed, your stock will be listed for sale in the marketplace.</h1>
        <br></br>
            <Link className="rounded border-2 border-blue-500 p-2 m-4 shadow-lg bg-gradient-to-r from-blue-400 to-white hover:bg-blue-500  transition-all duration-300 ease-in-out transform hover:text-white hover:scale-105" to="/Sell">Sell the stock 🧑</Link>
        </div>
        
        <div className="rounded-xl text-black bg-white shadow-lg/30 m-4 p-5">

           <h1 className="subpixel-antialiased  text-2xl font-mono m-4" > <strong className="text-4xl">Interested in buying stock?😊</strong><br></br>
        <br></br>
        Browse the available stocks listed for sale. Select the stock you want to purchase, specify the quantity, and confirm your transaction. 
        Once completed, the stocks will be added to your portfolio.</h1>
        <br></br>
    <Link className="rounded border-2 border-green-500 p-2 bg-linear-65 from-emerald-400 to-white-100 m-4 inset-shadow-sm inset-shadow-lg 
" to="/Load">Load the stock 💵💰</Link>
            
         </div>
    </div>
    </>)
}
export default Home;