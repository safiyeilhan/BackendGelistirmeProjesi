function bulunamadiHandler(req, res, next) {
  res.status(404).json({
    basarili: false,
    mesaj: `İstenen kaynak bulunamadı: ${req.method} ${req.originalUrl}`
  });
}

function hataYakalayici(err, req, res, next) {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      basarili: false,
      mesaj: 'Geçersiz JSON formatı. Lütfen geçerli bir JSON gövdesi gönderin.'
    });
  }

  console.error('Sunucu Hatası:', err);
  res.status(err.statusCode || 500).json({
    basarili: false,
    mesaj: err.message || 'Sunucu içi beklenmeyen bir hata oluştu.'
  });
}

module.exports = {
  bulunamadiHandler,
  hataYakalayici
};