
import express from 'express';


const app = express();


app.use(express.json());

// бд
let products = [
  { id: 1, name: 'Product One', price: 29.99 },
  { id: 2, name: 'Product Two', price: 49.99 },
];

// для получения ВСЕХ продуктов
app.get('/products', (req, res) => {
  res.json(products); 
});

// для получения одного продукта по ID
app.get('/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));

  // 404
  if (!product) return res.status(404).json({ message: 'Product not found' });

  res.json(product);
});

// для создания нового продукта
app.post('/products', (req, res) => {
  
  const newProduct = {
    id: products.length + 1, 
    name: req.body.name,     
    price: req.body.price,   
  };

  // Пуши
  products.push(newProduct);


  res.status(201).json(newProduct);
});

// серв
app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});
