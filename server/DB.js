const mongoose = require('mongoose');
const dbURL = 'mongodb+srv://rkcoder083:FriendsForever@project.8dedmtx.mongodb.net/Product_List?retryWrites=true&w=majority&appName=project';
const connectToDB = async () => {
    try {
        const con=await mongoose.connect(dbURL);
        console.log(`Connected to MongoDB ${con.connection.host}`);
    } catch (error) {
        console.error('Error connecting to MongoDB:', error);
    }
}
module.exports=connectToDB;