require('dotenv').config();
const express = require("express");
const app = express()
const PORT = process.env.PORT || 3000
const {connectDB, disconnectDB} = require("./database/db")
const BookRoutes = require('./routes/book-routes')

//DATABASE CONNECT
connectDB()
// disconnectDB()
//MIDDLEWARE
app.use(express.json())
app.use("/api/books", BookRoutes)

app.listen(PORT , ()=>{
    console.log("node js server is running in port", PORT)
})