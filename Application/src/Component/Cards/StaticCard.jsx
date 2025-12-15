import React from 'react';
function StaticCard(props){
return(<>
<div className='subpixel-antialiased flex rounded-lg space-x-4  bg-gradient-to-r from-indigo-500/60 via-purple-400/60 to-blue-500/80  p-4 mt-4 mx-4 shadow-xl text-shadow-lg text-2xl'>
<img className='w-28 h-28 object-cover rounded' src={props.img}/>
<div className='grow'>{props.content}</div>
<div className='flex flex-col space-y-2'>
    <div>
        <span className='text-white-200'>Price:</span>
        ₹ {props.price}
        </div>
    <div>
        <span className='text-white-600'>Quantity:</span>    
        {props.quantity}
        </div>
</div>
{/*  */}
</div>
</>)
}
export default StaticCard;