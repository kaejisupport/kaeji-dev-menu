var token = "8698688568:AAGXSOkOy0gL7fUhAYpPA6xwYexvpbMZark"; // Token S004

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var chatId = data.message ? data.message.chat.id : data.callback_query.message.chat.id;
    
    // 1. ส่งข้อความแรกพร้อมปุ่ม Inline (ปุ่มลิงก์)
    sendInlineMenu(chatId);
    
    // 2. ส่งข้อความที่สองเพื่อฝังปุ่ม Keyboard แถวล่าง (ปุ่มแสดง Menu)
    sendReplyKeyboard(chatId);
    
  } catch (err) {}
}

function sendInlineMenu(chatId) {
  var payload = {
    "chat_id": chatId,
    "text": "📋 **เมนูบันทึกข้อมูล (สาขาตลาดดวงแก้ว)**\nกรุณาคลิกเลือกรายการด้านล่างนี้ค่ะ:",
    "parse_mode": "Markdown",
    "reply_markup": JSON.stringify({
      "inline_keyboard": [
        [{"text": "🏪 ส่งรูปเข้างาน-ออกงาน", "url": "https://docs.google.com/forms/d/e/1FAIpQLSdSW-ZlcVLck_iV51XHQsy7leZlLDgiq5-6LRD8IjkxJPlVmQ/viewform"}],
        [{"text": "📍 ส่งรูปการปิดการขาย", "url": "https://docs.google.com/forms/d/e/1FAIpQLScnbOPsGcv5EVY7eN7kfRaUIxmYrM3whxuHkjbPRUKAtrjfgA/viewform"}],
        [{"text": "🧾 สมุดรูปหน้าสมุด-สลิปฝากเงินสด", "url": "https://docs.google.com/forms/d/e/1FAIpQLSf0OowHhZNkZ9QRGzthzvjDGvPALxoYn_lMFpbnlvNDlo8nNg/viewform"}],
        [{"text": "📦 เบิก-จ่ายของใช้", "url": "https://docs.google.com/forms/d/e/1FAIpQLScTXKG17duX-51jn0Q4utPV7z-wxm1c74rBVlNrm-vqekGvzA/viewform"}],
        [{"text": "⚠️ แจ้งปัญหาการทำงาน", "url": "https://docs.google.com/forms/d/e/1FAIpQLSex2r1oulHai3wmrF3k0gjS-qTvrHbkcKUbC651a6zeHoVQ3g/viewform"}]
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



	ตลาดดวงแก้ว
	S004
ส่งรูปเข้างาน-ออกงาน	https://docs.google.com/forms/d/e/1FAIpQLSdSW-ZlcVLck_iV51XHQsy7leZlLDgiq5-6LRD8IjkxJPlVmQ/viewform?usp=sharing&ouid=110435574378163396484
ส่งรูปการปิดการขาย	https://docs.google.com/forms/d/e/1FAIpQLScnbOPsGcv5EVY7eN7kfRaUIxmYrM3whxuHkjbPRUKAtrjfgA/viewform?usp=sharing&ouid=110435574378163396484
สมุดรูปหน้าสมุด-สลิปฝากเงินสด	https://docs.google.com/forms/d/e/1FAIpQLSf0OowHhZNkZ9QRGzthzvjDGvPALxoYn_lMFpbnlvNDlo8nNg/viewform?usp=sharing&ouid=110435574378163396484
เบิก-จ่ายของใช้	https://docs.google.com/forms/d/e/1FAIpQLScTXKG17duX-51jn0Q4utPV7z-wxm1c74rBVlNrm-vqekGvzA/viewform?usp=sharing&ouid=110435574378163396484
แจ้งปัญหาการทำงาน	https://docs.google.com/forms/d/e/1FAIpQLSex2r1oulHai3wmrF3k0gjS-qTvrHbkcKUbC651a6zeHoVQ3g/viewform?usp=sharing&ouid=110435574378163396484


// TRIGGER URL Do Must Run
https://api.telegram.org/bot
8698688568:AAGXSOkOy0gL7fUhAYpPA6xwYexvpbMZark
/setWebhook?url=
https://script.google.com/macros/s/AKfycbyuXJg3RdjcyoKRDnoPAtA3-y9Bum20v-iJPGiq3E1qY54hfmcGuZzOc5RPNnvp_imh/exec

