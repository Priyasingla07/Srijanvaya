import {Router} from 'express';
import crypto from 'crypto';
import Razorpay from 'razorpay';
import Order from '../models/Order.js';
const router=Router();
const cleanOrder=body=>({customer:body.customer,items:body.items,total:body.total});
router.post('/cod',async(req,res)=>{try{const {customer,items,total}=cleanOrder(req.body);if(!customer?.name||!customer?.phone||!customer?.address||!Array.isArray(items)||!items.length||!Number.isFinite(total)||total<=0)return res.status(400).json({message:'Please provide valid customer and order details'});const order=await Order.create({customer,items,total,paymentMethod:'COD',paymentStatus:'pending'});res.status(201).json({message:'Order received',orderId:order._id});}catch(e){res.status(500).json({message:'Could not place order'});}});
router.post('/create-payment-order',async(req,res)=>{try{if(!process.env.RAZORPAY_KEY_ID||!process.env.RAZORPAY_KEY_SECRET)return res.status(503).json({message:'Online payments are not configured yet'});const {items,customer}=req.body;if(!Array.isArray(items)||!items.length||!customer?.name)return res.status(400).json({message:'Invalid order details'});
 // Always calculate the total on the server from trusted product records in a production checkout.
 const amount=items.reduce((sum,item)=>sum+(Number(item.price)||0)*(Number(item.quantity)||0),0);
 if(!Number.isFinite(amount)||amount<=0)return res.status(400).json({message:'Invalid amount'});
 const razorpay=new Razorpay({key_id:process.env.RAZORPAY_KEY_ID,key_secret:process.env.RAZORPAY_KEY_SECRET});
 const rpOrder=await razorpay.orders.create({amount:Math.round(amount*100),currency:'INR',receipt:`crochet_${Date.now()}`});
 const order=await Order.create({customer,items,total:amount,paymentMethod:'Razorpay',paymentStatus:'created',razorpayOrderId:rpOrder.id});
 res.json({keyId:process.env.RAZORPAY_KEY_ID,razorpayOrderId:rpOrder.id,amount:rpOrder.amount,currency:rpOrder.currency,localOrderId:order._id});
 }catch(e){res.status(500).json({message:'Unable to start payment'});}});
router.post('/verify-payment',async(req,res)=>{try{const {razorpay_order_id,razorpay_payment_id,razorpay_signature,localOrderId}=req.body;const order=await Order.findById(localOrderId);if(!order||order.razorpayOrderId!==razorpay_order_id)return res.status(400).json({message:'Order not found'});const expected=crypto.createHmac('sha256',process.env.RAZORPAY_KEY_SECRET).update(`${order.razorpayOrderId}|${razorpay_payment_id}`).digest('hex');const a=Buffer.from(expected);const b=Buffer.from(razorpay_signature||'');if(a.length!==b.length||!crypto.timingSafeEqual(a,b))return res.status(400).json({message:'Payment verification failed'});order.razorpayPaymentId=razorpay_payment_id;order.paymentStatus='signature_verified';await order.save();res.json({verified:true,orderId:order._id});}catch(e){res.status(500).json({message:'Could not verify payment'});}});
export default router;
