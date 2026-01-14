const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
app.use(cors());

const PORT = process.env.PORT || 3000;
const API_TOKEN = process.env.BRAWL_API_TOKEN;

app.get('/api/trophies/:tag', async (req, res) => {
  const tag = req.params.tag.toUpperCase().replace('#', '');
  try {
    const response = await axios.get(`https://api.brawlstars.com/v1/players/%23${tag}`, {
      headers: {
        'Authorization': `Bearer ${API_TOKEN}`
      }
    });
    const trophies = response.data.trophies;
    res.json({ trophies });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar dados da API' });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
