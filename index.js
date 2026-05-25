const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON
app.use(express.json());

// Home Route
app.get('/', (req, res) => {
  res.send('✅ Elite Stock Broker API is running!');
});

// Login Route
app.post('/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ 
      success: false, 
      error: 'Email and password are required' 
    });
  }

  // Demo response (we'll improve this later)
  res.json({
    success: true,
    message: 'Login successful',
    user: { 
      email: email,
      name: "Demo Trader" 
    },
    token: 'demo-jwt-token-' + Date.now()
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
