var token = "8452494410:AAG4BL0lypApc-Q9YyX0CGBH6TTzfCEphLQ"; // Token S007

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
    "text": "📋 **เมนูบันทึกข้อมูล (สาขาปั๊ม ปตท.)**\nกรุณาคลิกเลือกรายการด้านล่างนี้ค่ะ:",
    "parse_mode": "Markdown",
    "reply_markup": JSON.stringify({
      "inline_keyboard": [
        [{"text": "🏪 ส่งรูปเข้างาน-ออกงาน", "url": "https://docs.google.com/forms/d/e/1FAIpQLSdqkmRZIauBVm4xhv7gLthES32v-mbmem-hVLVGLlHeU1F5Xg/viewform"}],
        [{"text": "📍 ส่งรูปการปิดการขาย", "url": "https://docs.google.com/forms/d/e/1FAIpQLScJLqkY58_BQIQCHK8CZxCZJNkl_-IYOPWfBpFaQT9yaOjIJQ/viewform"}],
        [{"text": "🧾 สมุดรูปหน้าสมุด-สลิปฝากเงินสด", "url": "https://docs.google.com/forms/d/e/1FAIpQLSen9cD-xRAUPwjUVkQrm2TcCOwSy9QLHoon2b3MOadAyxK6PQ/viewform"}],
        [{"text": "📦 เบิก-จ่ายของใช้", "url": "https://docs.google.com/forms/d/e/1FAIpQLSd_limvpb054e_Lpmw6BjctzkTI5i9wVggFqW7qsAOrNWbfgQ/viewform"}],
        [{"text": "⚠️ แจ้งปัญหาการทำงาน", "url": "https://docs.google.com/forms/d/e/1FAIpQLSfeWlaGm0sHOl-fJn59G0Q2DzK1RDKWtAMCB_AmMYjsEp2LHw/viewform"}]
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




// TRIGGER URL Do Must Run
https://api.telegram.org/bot
8452494410:AAG4BL0lypApc-Q9YyX0CGBH6TTzfCEphLQ
/setWebhook?url=
https://script.google.com/macros/s/AKfycbyrTgwqwXm58ZZp9XXIVUIkDXQB0yCjgPEfreJU6alWkiSRWW8603kaaEJuS8Eaaq1d/exec

