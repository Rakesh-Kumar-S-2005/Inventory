const express = require('express');
const connectToDB=require('./DB');
const cors = require('cors');
const model_product = require('./product');
const mongoose = require('mongoose');
const app=express();
app.use(express.json());
app.use(cors());
connectToDB();
app.get('/', async(req, res) => {
    try {
        const product = await model_product.find();
        return res.json({item:product});
    } catch (error) {
        // console.error('Error fetching products:', error);
        return res.status(500).json({ error: 'Internal Server Error' });
    }
});
app.post('/add', async (req, res) => {
    const { id, img, content, price, quantity } = req.body;
    model_product.create({ id, img, content, price, quantity })
        .then((res) => {   console.log('Product added successfully');})
        .catch((err) => { console.error('Error adding product:', err); });
}
)
app.put('/update', async (req, res) => {
    const { id,quantity } = req.body;
    (await model_product.updateOne({id:id}, { $set: { quantity: quantity } })).then(()=>{console.log('Product updated successfully');}).catch((err) => { console.error('Error updating product:', err); });
    res.json({ success: true });
})
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});