const {Schema}=require('mongoose');

const HoldingsSchema =new schema({
   name: string,
    qty: Number,
    
    price: Number,
    mode: String,
});
module.exports={OrdersSchema};