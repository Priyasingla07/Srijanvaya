import {Router} from 'express';
import Product from '../models/Product.js';
const router=Router();
router.get('/',async(req,res)=>{try{const products=await Product.find({inStock:true}).sort({createdAt:-1});res.json(products);}catch(e){res.status(500).json({message:'Could not load products'});}});
router.get('/:id',async(req,res)=>{try{const p=await Product.findById(req.params.id);if(!p)return res.status(404).json({message:'Product not found'});res.json(p);}catch(e){res.status(400).json({message:'Invalid product id'});}});
// IMPORTANT: Add authentication/authorization before enabling product create/update/delete routes.
export default router;
