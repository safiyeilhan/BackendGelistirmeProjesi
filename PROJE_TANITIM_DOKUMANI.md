# TASKFLOW — Görev ve Proje Yönetim Sistemi API'si

## 1. Projenin Amacı
Bu proje, Node.js ve Express.js kullanılarak geliştirilmiş, JSON tabanlı kalıcı veri saklama altyapısına sahip modüler bir REST API uygulamasıdır. Amaç; ekip içi görev ve kayıt süreçlerini uçtan uca yönetebilen, temiz routing ve middleware mimarisine sahip çalışan bir backend servisi sunmaktır.

## 2. Proje Senaryosu
Bir yazılım veya proje ekibinin görev ve kayıtlarını merkezi bir REST API üzerinden oluşturması, listelemesi, detayını görüntülemesi, güncellemesi ve silmesi hedeflenmektedir. Sistem istemci-sunucu (Client-Server) mimarisinde JSON formatında veri alışverişi yapar ve tüm HTTP isteklerini zaman damgası, HTTP metodu ve endpoint bilgisiyle loglar.

## 3. Sistem Özellikleri ve Mimari
* **RESTful CRUD Uç Noktaları:**
  * `POST /api/kayitlar`: Yeni kayıt oluşturma (`201 Created`)
  * `GET /api/kayitlar`: Tüm kayıtları listeleme (`200 OK`)
  * `GET /api/kayitlar/:id`: ID'ye göre tekil kayıt detayı getirme (`200 OK` / `404 Not Found`)
  * `PUT /api/kayitlar/:id`: Mevcut kaydı güncelleme (`200 OK` / `404 Not Found`)
  * `DELETE /api/kayitlar/:id`: Kaydı silme (`200 OK` / `404 Not Found`)
* **Middleware Katmanı:**
  * `logger`: Her isteğin zaman damgasını, metodunu, hedef URL'sini, durum kodunu ve yanıt süresini kayıt altına alır.
  * `bulunamadiHandler` & `hataYakalayici`: Tanımsız rotaları ve uygulama hatalarını standart JSON formatında yanıtlar.
* **Veri Kalıcılığı:** Kayıtlar `src/data/kayitlar.json` dosyasında saklanır ve UTF-8 BOM (`\uFEFF`) temizleme desteği sayesinde encoding kaynaklı okuma hatalarına karşı korunur.