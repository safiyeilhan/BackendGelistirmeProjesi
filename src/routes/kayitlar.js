const express = require('express');
const router = express.Router();
const { verileriOku, verileriYaz } = require('../utils/dosya');
const {
  idDogrula,
  kayitBodyDogrula,
  kismiGuncellemeDogrula
} = require('../middleware/dogrula');

// GET /api/kayitlar -> Query ile filtreleme ve arama
router.get('/', async (req, res, next) => {
  try {
    const { kategori, durum, arama } = req.query;
    let kayitlar = await verileriOku();

    if (kategori) {
      kayitlar = kayitlar.filter(
        (k) => k.kategori && k.kategori.toLowerCase() === String(kategori).toLowerCase()
      );
    }

    if (durum !== undefined) {
      if (durum !== 'true' && durum !== 'false') {
        return res.status(400).json({
          basarili: false,
          mesaj: '"durum" query parametresi yalnızca "true" veya "false" olabilir.'
        });
      }
      const hedefDurum = durum === 'true';
      kayitlar = kayitlar.filter((k) => k.durum === hedefDurum);
    }

    if (arama) {
      const aranan = String(arama).toLowerCase().trim();
      kayitlar = kayitlar.filter(
        (k) => k.baslik && k.baslik.toLowerCase().includes(aranan)
      );
    }

    return res.status(200).json({
      basarili: true,
      toplam: kayitlar.length,
      veri: kayitlar
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/kayitlar/:id -> Params ile tek kayıt getirme
router.get('/:id', idDogrula, async (req, res, next) => {
  try {
    const kayitlar = await verileriOku();
    const kayit = kayitlar.find((k) => k.id === req.parsedId);

    if (!kayit) {
      return res.status(404).json({
        basarili: false,
        mesaj: `ID değeri ${req.parsedId} olan kayıt bulunamadı.`
      });
    }

    return res.status(200).json({
      basarili: true,
      veri: kayit
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/kayitlar -> Body ile yeni kayıt oluşturma
router.post('/', kayitBodyDogrula, async (req, res, next) => {
  try {
    const { baslik, kategori = 'genel', durum = false } = req.body;
    const kayitlar = await verileriOku();

    const yeniId =
      kayitlar.length > 0
        ? Math.max(...kayitlar.map((k) => Number(k.id) || 0)) + 1
        : 1;

    const yeniKayit = {
      id: yeniId,
      baslik: baslik.trim(),
      kategori: kategori.trim(),
      durum,
      olusturulmaTarihi: new Date().toISOString()
    };

    kayitlar.push(yeniKayit);
    await verileriYaz(kayitlar);

    return res.status(201).json({
      basarili: true,
      mesaj: 'Kayıt başarıyla oluşturuldu.',
      veri: yeniKayit
    });
  } catch (err) {
    next(err);
  }
});

// PUT /api/kayitlar/:id -> Kaydı tamamen güncelleme
router.put('/:id', idDogrula, kayitBodyDogrula, async (req, res, next) => {
  try {
    const { baslik, kategori = 'genel', durum = false } = req.body;
    const kayitlar = await verileriOku();
    const index = kayitlar.findIndex((k) => k.id === req.parsedId);

    if (index === -1) {
      return res.status(404).json({
        basarili: false,
        mesaj: `Güncellenecek kayıt bulunamadı (ID: ${req.parsedId}).`
      });
    }

    kayitlar[index] = {
      id: req.parsedId,
      baslik: baslik.trim(),
      kategori: kategori.trim(),
      durum,
      olusturulmaTarihi: kayitlar[index].olusturulmaTarihi,
      guncellenmeTarihi: new Date().toISOString()
    };

    await verileriYaz(kayitlar);

    return res.status(200).json({
      basarili: true,
      mesaj: 'Kayıt tamamen güncellendi.',
      veri: kayitlar[index]
    });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/kayitlar/:id -> Kaydı kısmi güncelleme
router.patch('/:id', idDogrula, kismiGuncellemeDogrula, async (req, res, next) => {
  try {
    const { baslik, kategori, durum } = req.body;
    const kayitlar = await verileriOku();
    const index = kayitlar.findIndex((k) => k.id === req.parsedId);

    if (index === -1) {
      return res.status(404).json({
        basarili: false,
        mesaj: `Güncellenecek kayıt bulunamadı (ID: ${req.parsedId}).`
      });
    }

    if (baslik !== undefined) kayitlar[index].baslik = baslik.trim();
    if (kategori !== undefined) kayitlar[index].kategori = kategori.trim();
    if (durum !== undefined) kayitlar[index].durum = durum;
    kayitlar[index].guncellenmeTarihi = new Date().toISOString();

    await verileriYaz(kayitlar);

    return res.status(200).json({
      basarili: true,
      mesaj: 'Kayıt kısmi olarak güncellendi.',
      veri: kayitlar[index]
    });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/kayitlar/:id -> Kayıt silme
router.delete('/:id', idDogrula, async (req, res, next) => {
  try {
    const kayitlar = await verileriOku();
    const index = kayitlar.findIndex((k) => k.id === req.parsedId);

    if (index === -1) {
      return res.status(404).json({
        basarili: false,
        mesaj: `Silinecek kayıt bulunamadı (ID: ${req.parsedId}).`
      });
    }

    const silinen = kayitlar.splice(index, 1)[0];
    await verileriYaz(kayitlar);

    return res.status(200).json({
      basarili: true,
      mesaj: 'Kayıt başarıyla silindi.',
      veri: silinen
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;