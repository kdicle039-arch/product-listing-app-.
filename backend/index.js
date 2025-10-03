const express = require('express');
const cors = require('cors');
const axios = require('axios');
const products = require('./data/products.json');

const app = express();
app.use(cors());
const PORT = process.env.PORT || 5000;

// Fetch live gold price
async function getGoldPrice() {
    try {
        const response = await axios.get('https://www.metals-api.com/api/latest?access_key=YOUR_API_KEY&base=USD&symbols=XAU');
        const goldPricePerOunce = response.data.rates.XAU;
        return goldPricePerOunce / 31.1035; // USD per gram
    } catch (err) {
        console.error('Error fetching gold price, using fallback:', err.message);
        return 60; // fallback USD/g
    }
}

app.get('/api/products', async (req, res) => {
    const { minPrice, maxPrice, minPopularity, maxPopularity } = req.query;
    const goldPrice = await getGoldPrice();

    let result = products.map(product => {
        const price = ((product.popularityScore + 1) * product.weight * goldPrice).toFixed(2);
        return { ...product, price };
    });

    if (minPrice) result = result.filter(p => +p.price >= +minPrice);
    if (maxPrice) result = result.filter(p => +p.price <= +maxPrice);
    if (minPopularity) result = result.filter(p => p.popularityScore >= +minPopularity);
    if (maxPopularity) result = result.filter(p => p.popularityScore <= +maxPopularity);

    res.json(result);
});

app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
