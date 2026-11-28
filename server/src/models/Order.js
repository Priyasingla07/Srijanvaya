import mongoose from 'mongoose';
const orderSchema=new mongoose.Schema({customer:{name:String,phone:String,email:String,address:String,city:String,pincode:String,notes:String},items:[{productId:String,name:String,price:Number,quantity:Number}],total:Number,paymentMethod:{type:String,default:'COD'},paymentStatus:{type:String,default:'pending'},razorpayOrderId:String,razorpayPaymentId:String},{timestamps:true});
export default mongoose.model('Order',orderSchema);
