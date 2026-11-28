const fs = require('fs').promises;
const path = require('path');

const veriYolu = path.join(__dirname, '../data/kayitlar.json');

async function verileriOku() {
  try {
    let icerik = await fs.readFile(veriYolu, 'utf-8');
    icerik = icerik.replace(/^\uFEFF/, '').trim();
    if (!icerik) {
      return [];
    }
    return JSON.parse(icerik);
  } catch (err) {
    if (err.code === 'ENOENT') {
      await verileriYaz([]);
      return [];
    }
    throw err;
  }
}

async function verileriYaz(veri) {
  await fs.writeFile(veriYolu, JSON.stringify(veri, null, 2), 'utf-8');
}

module.exports = { verileriOku, verileriYaz };