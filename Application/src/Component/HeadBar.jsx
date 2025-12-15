import React from 'react'
import {Link} from 'react-router-dom'
function HeadBar() {
    return(
    <>
        <div className=" bg-black subpixel-antialiased flex rounded-lg justify-between items-center  p-4 m-4 shadow-xl sticky top-0 z-50">
            <h1 className="text-shadow-lg/10 text-white text-2xl">R K TRADERS</h1>
            <nav>
                <ul className="flex space-x-4">
                    <li><Link to="/" className="text-white hover:text-shadow-lg">Home</Link></li>
                    <li><Link to="/about" className="text-white hover:text-shadow-lg">About</Link></li>
                    <li><Link to="/contact" className="text-white hover:text-shadow-lg">Contact</Link></li>
                </ul>
            </nav>
        </div>
        </>)
        }
export default HeadBar