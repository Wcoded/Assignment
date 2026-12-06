const express= require('express');
const app= express();
const PORT=3000;
const products=[]

app.post('/api/products',(req,res)=>{
    const {id, name, description, category, price, brand, image, quantity, sku, rating} = req.body;
    if (!name || !price) 
        res.status(400).json({error: 'Name and price required'})
    else {
        const newProduct= {id, name, description, category, price, brand, image, quantity, sku, rating};
        products.push(newProduct);
        res.status(201).json(newProduct);
    }
} );

app.get('/api/products', (req,res)=>{
    res.send(products)
});

app.patch("/products/:id",(req,res)=> {
    const id= Number(req.params.id);

    const product=products.find(p => p.id === id);

    if(!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    Object.assign(product,req.body);
    
    res.status(200).json({
        message: "Product updated successfully",
        product
    });
});

app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
});

