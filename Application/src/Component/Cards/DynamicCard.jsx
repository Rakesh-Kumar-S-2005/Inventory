import React from 'react';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { incQuantity,decQuantity,updateProduct} from '../Data/slice';
function DynamicCard(props){
    const dispatch = useDispatch();
    const form = useSelector(state =>
  state.product.products[props.id]
);
    // console.log(form);
    function handleDecrease() {
      
       dispatch(decQuantity(props.id));
        }
     function handleIncrease(){
         dispatch(incQuantity(props.id));
     }
     function handleUpdate() {
        dispatch(updateProduct({ id: form.id, quantity: form.quantity }));
     }
return(<>
<div className='subpixel-antialiased flex rounded-lg space-x-4  bg-gradient-to-r from-indigo-500/60 via-purple-400/60 to-blue-500/80  p-4 mt-4 mx-4 shadow-xl text-shadow-lg text-2xl'>
<img className='w-28 h-28 object-cover rounded' src={form.img}/>
<div className='grow'>{form.content}</div>
<div className='flex flex-col space-y-2'>
    <div>
        <span className='text-white-200'>Price:</span>
        ₹ {form.price}
        </div>
    <div>
        <div className='flex items-center space-x-2'>
        <span className='text-white-600'>Quantity:</span>    
        <button  className='' onClick={handleDecrease}>-</button>
        <div className='flex items-center justify-center w-10 h-10 bg-white/20 rounded-lg text-white text-lg font-semibold'>
        {form.quantity}
        </div>
        <button className='' onClick={handleIncrease}>+</button> 
        </div>
        </div>
        <button onClick={handleUpdate} className="m-4 px-6 py-2 rounded-lg bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 text-white font-bold shadow-lg hover:scale-105 hover:from-green-500 hover:to-teal-500 transition-all duration-200">Update</button>
</div>
</div>
</>)
}
export default DynamicCard;