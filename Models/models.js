
const mongoose = require('mongoose')


const UserSchema=mongoose.Schema({
    name : {type : String , required: true },
    email : {type: String , required: true, unique: true},
    password : {type: String , required: true},
    role: {type: String , enum:["customer", 'staff', 'admin'], default: 'customer'},
}, {timestamps: true});

const MenuItemSchema = mongoose.Schema({
    name : {type: String, required: true},
    description: String,
    price: { type: Number, required: true},
    category: {type: String, enum: ['starter', 'main', 'dessert', 'drink']},
    available: {type: Boolean, default: true}
}, {timestamps: true})

const TableSchema = mongoose.Schema({
    tableNumber: {type: Number, required: true, unique: true},
    capacity: {type: Number, required:true},
    isAvailable: {type: Boolean, default: true}

}, {timestamps: true})

const ReservationSchema = mongoose.Schema({
    customer: {type: mongoose.Schema.Types.ObjectId, ref:'User', required: true},
    table: {type: mongoose.Schema.Types.ObjectId, ref:'Table', required: true},
    reservationTime: {type:Date, required: true},
    status: {type: String, enum:['reserved', 'completed', 'cancelled'], default: 'reserved'}
}, {timestamps:true})

const InventorySchema = mongoose.Schema({
    itemName: {type: String, required: true},
    quantity: { type: Number, required: true },
    unit: { type: String, enum: ["kg", "litre", "pieces"], required: true },
    lowStockAlert: { type: Number, default: 5 }
}, {timestamps: true})

const OrderSchema =  mongoose.Schema({
    customer: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    table: { type: mongoose.Schema.Types.ObjectId, ref: "Table" }, // optional if dine-in
    items: [{
    menuItem: { type: mongoose.Schema.Types.ObjectId, ref: "MenuItem", required: true },
    quantity: { type: Number, required: true }
    }],
    totalAmount: { type: Number, required: true },
    status: { type: String, enum: ["pending", "completed", "cancelled"], default: "pending" }
}, { timestamps: true });

const User = mongoose.model("User", UserSchema) 
const MenuItem = mongoose.model('MenuItem', MenuItemSchema)
const Table = mongoose.model('Table', TableSchema)
const Reservation = mongoose.model('Reservation', ReservationSchema)
const Inventory = mongoose.model('Inventory', InventorySchema)
const Order = mongoose.model('Order', OrderSchema)

module.exports = {User, MenuItem, Table, Reservation, Inventory, Order}