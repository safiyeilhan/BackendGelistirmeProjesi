function logger(req, res, next) {
  const baslangic = Date.now();

  res.on('finish', () => {
    const gecenSure = Date.now() - baslangic;
    const zaman = new Date().toISOString();
    console.log(
      `[${zaman}] ${req.method} ${req.originalUrl} -> Status: ${res.statusCode} (${gecenSure}ms)`
    );
  });

  next();
}

module.exports = logger;