const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
require('dotenv').config()
const ConnectDB = require('./db.service')


const app = express()
app.use(express.json())
app.use(cors())
ConnectDB(process.env.Connection_String)


app.get('/', (req,res)=>{
    res.send('hellow')
})

const MenuRouter = require('./Routes/Menu.routes')
const OrderRouter = require('./Routes/Order.routes')
const ReservationRouter = require('./Routes/Reservation.routes')
const InventoryRouter = require('./Routes/Inventory.routes')
const TableRouter = require('./Routes/Table.routes')
const UserRouter = require('./Routes/User.routes')
app.use('/user', UserRouter)
app.use('/menu', MenuRouter)
app.use('/order', OrderRouter)
app.use('/reservation', ReservationRouter)
app.use('/inventory', InventoryRouter)
app.use('/table', TableRouter)

app.listen(3000, ()=>{
    console.log("App Running at http://localhost:3000/")
})