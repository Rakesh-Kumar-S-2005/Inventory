import { useFormik } from "formik";
import * as Yup from "yup";
import { addProduct } from "./Data/slice";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
function Update(){
    const navi=useNavigate();
    const dispatch = useDispatch();
    const form= useFormik({
        initialValues:{
            id:"",
            img:"",
            content:"",
            price:"",
            quantity:""
        },
validationSchema:Yup.object({
    id:Yup.string().required("ID is required"),
    img:Yup.string().url("Invalid URL").required("Image URL is required"),  
    content:Yup.string().required("Content is required"),
    price:Yup.number().required("Price is required").positive("Price must be positive"),
}),
        onSubmit:()=>{ 
            // console.log("Update successful");
            dispatch(addProduct(form.values));
            navi('/');

        }
})
    return(<div className="bg-gray-100  m-4 rounded-lg flex items-center justify-center">
        <form onSubmit={form.handleSubmit} className="flex flex-col p-6 text-black">
            <h1 className="text-3xl font-bold mb-6">Update Item</h1>
            <label className="mb-2">            
                ID:
                <input type="text" name="id" value={form.values.id} onChange={form.handleChange} className="border p-2 rounded w-full" />   
            </label>
            <p className="text-red-500 min-h-[1.5em]">{form.touched.id && form.errors.id ? <p className="text-red-500">{form.errors.id}</p> : <p>  </p>}</p>
            <label className="mb-2">    
                Image URL:
                <input type="text" name="img" value={form.values.img} onChange={form.handleChange} className="border p-2 rounded w-full" />
            </label>
            <p className="text-red-500 min-h-[1.5em]">{form.touched.img && form.errors.img ? <p className="text-red-500">{form.errors.img}</p> :<p>  </p>}</p>
            <label className="mb-2">        
                Content:
                <input type="text" name="content" value={form.values.content} onChange={form.handleChange} className="border p-2 rounded w-full" /> 
            </label>
            <p className="text-red-500 min-h-[1.5em]">{form.touched.content && form.errors.content ? <p className="text-red-500">{form.errors.content}</p> : <p> </p>}</p>
            <label className="mb-2">
                Price:
                <input type="number" name="price" value={form.values.price} onChange={form.handleChange} className="border p-2 rounded w-full" />
            </label>        
            <p className="text-red-500 min-h-[1.5em]">
                {form.touched.price && form.errors.price ? form.errors.price:""}
                </p>
            <label className="mb-2">
                Quantity:
                <input type="number" name="quantity" value={form.values.quantity} onChange={form.handleChange} className="border p-2 rounded w-full" /> 
            </label>
            <p className="text-red-500 min-h-[1.5em]">{form.touched.quantity && form.errors.quantity ? <p className="text-red-500">{form.errors.quantity}</p> : <p> </p>} </p>

            <button type="submit" className="mt-4 px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition duration-200">Update Item</button>
        </form>
    </div>)
}
export default Update;