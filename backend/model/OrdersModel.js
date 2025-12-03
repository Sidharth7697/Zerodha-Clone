const {model} = require("mongoose");

const {OrdersSchema} = require('../schemas/OrdersSchema');

const OrderssModel = new model("order", OrdersSchema);

module.exports = { OrderssModel };