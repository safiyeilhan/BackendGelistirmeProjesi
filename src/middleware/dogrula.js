function idDogrula(req, res, next) {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      basarili: false,
      mesaj: 'Geçersiz ID parametresi. Pozitif bir tam sayı gönderilmelidir.'
    });
  }

  req.parsedId = id;
  next();
}

function kayitBodyDogrula(req, res, next) {
  const { baslik, kategori, durum } = req.body;

  if (!baslik || typeof baslik !== 'string' || baslik.trim().length < 2) {
    return res.status(400).json({
      basarili: false,
      mesaj: 'Alan doğrulama hatası: "baslik" en az 2 karakterlik bir metin olmalıdır.'
    });
  }

  if (kategori !== undefined && typeof kategori !== 'string') {
    return res.status(400).json({
      basarili: false,
      mesaj: 'Alan doğrulama hatası: "kategori" metin (string) olmalıdır.'
    });
  }

  if (durum !== undefined && typeof durum !== 'boolean') {
    return res.status(400).json({
      basarili: false,
      mesaj: 'Alan doğrulama hatası: "durum" mantıksal değer (true/false) olmalıdır.'
    });
  }

  next();
}

function kismiGuncellemeDogrula(req, res, next) {
  const { baslik, kategori, durum } = req.body;

  if (
    baslik === undefined &&
    kategori === undefined &&
    durum === undefined
  ) {
    return res.status(400).json({
      basarili: false,
      mesaj: 'Güncelleme için en az bir alan ("baslik", "kategori", "durum") gönderilmelidir.'
    });
  }

  if (baslik !== undefined && (typeof baslik !== 'string' || baslik.trim().length < 2)) {
    return res.status(400).json({
      basarili: false,
      mesaj: '"baslik" gönderildiyse en az 2 karakterlik metin olmalıdır.'
    });
  }

  if (kategori !== undefined && typeof kategori !== 'string') {
    return res.status(400).json({
      basarili: false,
      mesaj: '"kategori" gönderildiyse metin (string) olmalıdır.'
    });
  }

  if (durum !== undefined && typeof durum !== 'boolean') {
    return res.status(400).json({
      basarili: false,
      mesaj: '"durum" gönderildiyse boolean olmalıdır.'
    });
  }

  next();
}

module.exports = {
  idDogrula,
  kayitBodyDogrula,
  kismiGuncellemeDogrula
};