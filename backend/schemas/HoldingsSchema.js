const {schema}=require('mongoose');

const HoldingsSchema =new schema({
name: string,
    qty: Number,
    avg: Number,
    price: Number,
    net: string,
    day: string,
});
module.exports={HoldingsSchema};