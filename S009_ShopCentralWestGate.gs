var token = "8664148055:AAEmkAAMbAGcPhD8Zd1MZpTHSDB9CPBQF9M"; // Token S009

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
    "text": "📋 **เมนูบันทึกข้อมูล (สาขาเซ็นทรัล เวสต์เกต)**\nกรุณาคลิกเลือกรายการด้านล่างนี้ค่ะ:",
    "parse_mode": "Markdown",
    "reply_markup": JSON.stringify({
      "inline_keyboard": [
        [{"text": "🏪 ส่งรูปเข้างาน-ออกงาน", "url": "https://docs.google.com/forms/d/e/1FAIpQLSfAacJWUzcNNTlI76KpGNkQnT7-JUjbC3EJ2OC0-YTWTUGt6g/viewform"}],
        [{"text": "📍 ส่งรูปการปิดการขาย", "url": "https://docs.google.com/forms/d/e/1FAIpQLSdkbWPbQ1eSDK1VKyAaMRjO6pZmW9-t2Cik4931yYgrVbjl7A/viewform"}],
        [{"text": "🧾 สมุดรูปหน้าสมุด-สลิปฝากเงินสด", "url": "https://docs.google.com/forms/d/e/1FAIpQLSd4FJSNdOJVAFku4-tgsDGeQ0q4MjxZak0M4xPKnYS2Bx5s3g/viewform"}],
        [{"text": "📦 เบิก-จ่ายของใช้", "url": "https://docs.google.com/forms/d/e/1FAIpQLSfSruDyT3Q20hZ9ClzgZj7AC-X0bBK0vDzx2syOMWmPtOAI_Q/viewform"}],
        [{"text": "⚠️ แจ้งปัญหาการทำงาน", "url": "https://docs.google.com/forms/d/e/1FAIpQLSe4fOIryueRv7iV2Ovh5UDArkDerWYd1Mvjqflr1wuEDnQJdA/viewform"}]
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





	เซ็นทรัล เวสต์เกต
	S009
ส่งรูปเข้างาน-ออกงาน	https://docs.google.com/forms/d/e/1FAIpQLSfAacJWUzcNNTlI76KpGNkQnT7-JUjbC3EJ2OC0-YTWTUGt6g/viewform?usp=sharing&ouid=110435574378163396484
ส่งรูปการปิดการขาย	https://docs.google.com/forms/d/1sTcD_gIZitaywgr1MwLItRmTw0cUkevrve1hQpL2tmk/edit?usp=drive_web&ouid=110435574378163396484
สมุดรูปหน้าสมุด-สลิปฝากเงินสด	https://docs.google.com/forms/d/e/1FAIpQLSd4FJSNdOJVAFku4-tgsDGeQ0q4MjxZak0M4xPKnYS2Bx5s3g/viewform?usp=sharing&ouid=110435574378163396484
เบิก-จ่ายของใช้	https://docs.google.com/forms/d/e/1FAIpQLSfSruDyT3Q20hZ9ClzgZj7AC-X0bBK0vDzx2syOMWmPtOAI_Q/viewform?usp=sharing&ouid=110435574378163396484
แจ้งปัญหาการทำงาน	https://docs.google.com/forms/d/e/1FAIpQLSe4fOIryueRv7iV2Ovh5UDArkDerWYd1Mvjqflr1wuEDnQJdA/viewform?usp=sharing&ouid=110435574378163396484


https://api.telegram.org/bot
8664148055:AAEmkAAMbAGcPhD8Zd1MZpTHSDB9CPBQF9M
/setWebhook?url=
https://script.google.com/macros/s/AKfycbyRMjU7xrEbRsgqBYMnLDrSyaYCFEqgN8SQTchiXWXEQJpw2N0sKoki5u_U3CROExSR/exec