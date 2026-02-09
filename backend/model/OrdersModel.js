const {model}=require('mongoose');
const { OrderSchema}=require("../schemas/OrderSchema");
const { OrdersSchema } = require('../schemas/OrdersSchema');
const OrdersModel= new model("order", OrdersSchema);
model.exports={OrdersModel};