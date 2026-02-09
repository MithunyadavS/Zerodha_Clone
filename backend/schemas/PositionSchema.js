const {Schema}=require('mongoose');

const HoldingsSchema =new schema({
     product: string,
     name:string,
    qty: Number,
    avg: Number,
    price: Number,
    net: string,
    day: string,
    isLoss:Boolean,
});
module.exports={PositionSchema};