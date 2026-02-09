const {model}=require('mongoose');
const {PositionSchema}=require("../schemas/OrdersSchema");
const PositionModel=new model("order",PositionModel);
model.exports={PositionModel};
