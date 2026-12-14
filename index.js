const express=require('express')
const path=require('path')
const app=express()
app.use(express.json())
app.set('view engine','ejs')
app.set('views',path.join(__dirname,'views'))

const products = [
  { id: 1, name: 'Wireless Mouse', price: 29.99, category: 'Electronics', inStock: true },
  { id: 2, name: 'Mechanical Keyboard', price: 89.99, category: 'Electronics', inStock: true },
  { id: 3, name: 'USB-C Hub', price: 45.00, category: 'Accessories', inStock: false },
  { id: 4, name: '27-inch 4K Monitor', price: 329.99, category: 'Electronics', inStock: true },
  { id: 5, name: 'Ergonomic Office Chair', price: 249.50, category: 'Furniture', inStock: true },
  { id: 6, name: 'Laptop Stand', price: 34.99, category: 'Accessories', inStock: true },
  { id: 7, name: 'Noise-Cancelling Headphones', price: 199.00, category: 'Audio', inStock: false },
  { id: 8, name: '1080p Webcam', price: 59.99, category: 'Electronics', inStock: true },
  { id: 9, name: 'Desk Mat', price: 19.99, category: 'Accessories', inStock: true },
  { id: 10, name: 'LED Desk Lamp', price: 39.95, category: 'Home Office', inStock: true }
];

app.get('/products',(req,res)=>{
    res.render('product',{products})
})


app.listen(4005,()=>{
    console.log("server is running at 4005....")
})

