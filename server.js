const express = require('express');
const app = express();
app.use(express.json());

// Health endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'UP' });
});

// Products endpoint (v1.0)
let products = [
  { id: 1, name: 'Laptop', price: 50000 },
  { id: 2, name: 'Phone', price: 20000 }
];

app.get('/products', (req, res) => {
  res.json(products);
});

// Products search (v1.1)
app.get('/products/search', (req, res) => {
  const keyword = req.query.q;
  if (!keyword) {
    return res.status(400).json({ error: 'Query param q required' });
  }
  const result = products.filter(p =>
    p.name.toLowerCase().includes(keyword.toLowerCase())
  );
  res.json(result);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Product service running on port ${PORT}`);
});
