var token = "8764973227:AAFs8s6-9MP_L7iZ24mmFHfBfECb1SyWwSw"; // Token S001 ต้นสัก

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var chatId = data.message ? data.message.chat.id : data.callback_query.message.chat.id;
    
    sendInlineMenu(chatId);
    sendReplyKeyboard(chatId);
    
  } catch (err) {}
}

function sendInlineMenu(chatId) {
  var payload = {
    "chat_id": chatId,
    "text": "📋 **เมนูบันทึกข้อมูล (สาขาต้นสัก)**\nกรุณาคลิกเลือกรายการด้านล่างนี้ค่ะ:",
    "parse_mode": "Markdown",
    "reply_markup": JSON.stringify({
      "inline_keyboard": [
        [{"text": "🏪 ส่งรูปเข้างาน-ออกงาน", "url": "https://docs.google.com/forms/d/e/1FAIpQLSdJeGmy6qoncVKmOCRYfMOyMrLkGwk-yCJeAoquWWYwj3pq4A/viewform"}],
        [{"text": "📍 ส่งรูปการปิดการขาย", "url": "https://docs.google.com/forms/d/e/1FAIpQLSfYshH1mVdwKLsW9UEgyj2Ri1rS-D8280D_9KG4WoDfKeDiQQ/viewform"}],
        [{"text": "🧾 สมุดรูปหน้าสมุด-สลิปฝากเงินสด", "url": "https://docs.google.com/forms/d/e/1FAIpQLSfr5Yqrp8pw3_OITAzjuQZ_cnY4fBjeoSdRZW8iFuI8mZBF5Q/viewform"}],
        [{"text": "📦 เบิก-จ่ายของใช้", "url": "https://docs.google.com/forms/d/e/1FAIpQLScm20aARiRBSDNjScQ-Vr-NTcnPXNqr4pGYPaR0QVKzggALSw/viewform"}],
        [{"text": "⚠️ แจ้งปัญหาการทำงาน", "url": "https://docs.google.com/forms/d/e/1FAIpQLSdDuL65Bs9RerD2XL16S3vyBPRTzxE8INMtXaqSMwQCvnJgdQ/viewform"}]
      ]
    })
  };
  callTelegram(payload);
}


function sendReplyKeyboard(chatId) {
  var payload = {
    "chat_id": chatId,
    "text": "📱 ปุ่มเมนูแสดงที่ด้านล่างแล้วค่ะ",
    "reply_markup": JSON.stringify({
      "keyboard": [[{"text": "📱 แสดง Menu"}]],
      "resize_keyboard": true
    })
  };
  callTelegram(payload);
}

function callTelegram(payload) {
  var url = "https://api.telegram.org/bot" + token + "/sendMessage";
  UrlFetchApp.fetch(url, {
    "method": "post",
    "contentType": "application/json",
    "payload": JSON.stringify(payload)
  });
}


ส่งรูปเข้างาน-ออกงาน	"https://docs.google.com/forms/d/e/1FAIpQLSdJeGmy6qoncVKmOCRYfMOyMrLkGwk-yCJeAoquWWYwj3pq4A/viewform?usp=sharing&ouid=110435574378163396484
ส่งรูปการปิดการขาย	https://docs.google.com/forms/d/e/1FAIpQLSfYshH1mVdwKLsW9UEgyj2Ri1rS-D8280D_9KG4WoDfKeDiQQ/viewform?usp=sharing&ouid=110435574378163396484
สมุดรูปหน้าสมุด-สลิปฝากเงินสด	https://docs.google.com/forms/d/e/1FAIpQLSfr5Yqrp8pw3_OITAzjuQZ_cnY4fBjeoSdRZW8iFuI8mZBF5Q/viewform?usp=sharing&ouid=110435574378163396484
เบิก-จ่ายของใช้	https://docs.google.com/forms/d/e/1FAIpQLScm20aARiRBSDNjScQ-Vr-NTcnPXNqr4pGYPaR0QVKzggALSw/viewform?usp=sharing&ouid=110435574378163396484
แจ้งปัญหาการทำงาน	https://docs.google.com/forms/d/e/1FAIpQLSdDuL65Bs9RerD2XL16S3vyBPRTzxE8INMtXaqSMwQCvnJgdQ/viewform?usp=sharing&ouid=110435574378163396484

// TRIGGER URL Do Must Run
https://api.telegram.org/bot
8764973227:AAFs8s6-9MP_L7iZ24mmFHfBfECb1SyWwSw
/setWebhook?url=
https://script.google.com/macros/s/AKfycbxmq-b3Vj_17HTbwQGwztv7bidMginRQeSApZ9xKaSjkZNQyhR1soOA9ymLngKNZzE12Q/exec