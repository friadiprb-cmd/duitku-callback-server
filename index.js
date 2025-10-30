const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

// ROUTE UTAMA (cek server hidup)
app.get("/", (req, res) => {
  res.send("✅ Duitku Callback Server aktif!");
});

// ROUTE CALLBACK DUITKU
app.post("/callback", (req, res) => {
  const data = req.body;
  console.log("📩 Callback dari Duitku:", data);

  /*
    Contoh data callback Duitku:
    {
      "merchantCode": "D1234",
      "paymentAmount": "15000",
      "merchantOrderId": "INV001",
      "resultCode": "00",
      "resultMsg": "SUCCESS",
      "reference": "INV123456",
      "signature": "abc123..."
    }
  */

  if (data.resultCode === "00") {
    console.log(`✅ Pembayaran sukses untuk Order ID: ${data.merchantOrderId}`);
    // Di sini kamu bisa update status transaksi jadi "LUNAS"
    // Misalnya simpan ke database atau kirim ke sistem kamu
  } else {
    console.log(`❌ Pembayaran gagal / belum selesai untuk ${data.merchantOrderId}`);
  }

  // Wajib kirim respon "OK" ke Duitku
  res.status(200).send("OK");
});

// Jalankan server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server berjalan di port ${PORT}`));