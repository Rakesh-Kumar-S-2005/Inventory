import { createSlice,createAsyncThunk} from "@reduxjs/toolkit";
import axios from "axios";
export const fecthProducts = createAsyncThunk('product/fetchProducts', async () => {
    try {
        const res=await axios.get('http://localhost:3000/')
        return res.data;
     // Adjust the URL as needed
         // Assuming the API returns an array of products
    }
    catch (error) {
        console.error('Failed to fetch products:', error);  
    }
})
const productSlice = createSlice({
    name: "product",
    initialState: {
      products:[],
      loading:false
    },
    reducers: {
        incQuantity: (state, action) => {
            const index = state.products.findIndex(product => product.id === action.payload);
            if (index !== -1) {
                state.products[index].quantity = parseInt(state.products[index].quantity) + 1;
            }
            console.log(action.payload)
        },
        decQuantity: (state, action) => {
            const index = state.products.findIndex(product => product.id === action.payload);
            if (index !== -1 && state.products[index].quantity > 0) {
                state.products[index].quantity= parseInt(state.products[index].quantity )- 1;
            }
            console.log(action.payload)
        },
        addProduct: (state, action) => {
            const { id, img, content, price, quantity } = action.payload;
            axios.post('http://localhost:3000/add', { id, img, content, price, quantity }).then((res) => {
                console.log('Product added successfully');
            }).catch((err) => {
                console.error('Error adding product:', err);
            });
            // state.push({ id, img, content, price, quantity });
        },
        updateProduct: (state, action) => {
            // const index = state.findIndex(product => product.id === action.payload.id);
            // if (index !== -1) {
            //     state[index] = action.payload;
            // }
            const { id, quantity } = action.payload;
            axios.put('http://localhost:3000/update', { id, quantity }).then((res)=>{
                console.log('Product updated successfully');
            }).catch((err) => {
                console.error('Error updating product:', err);
            })
        }
    },
    
    extraReducers:(builder) => {
    builder
      .addCase(fecthProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fecthProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload.item;
        // {
        //     console.log('Products fetched successfully:', action.payload.item);
        // }
        state.loading = false;
          });
    }
});

export const { addProduct, removeProduct, updateProduct,incQuantity,decQuantity } = productSlice.actions;
export default productSlice.reducer;