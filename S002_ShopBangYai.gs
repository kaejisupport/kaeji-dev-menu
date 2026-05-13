var token = "8269938751:AAHNlnrOlTQ5FvUGedw4GwvJ2j8qoqJj-Bk"; // Token บางใหญ่ S002

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var chatId = data.message ? data.message.chat.id : data.callback_query.message.chat.id;
    
    // 1. ส่งข้อความแรกพร้อมปุ่ม Inline (ปุ่มลิงก์สาขาบางใหญ่)
    sendInlineMenu(chatId);
    
    // 2. ส่งข้อความที่สองเพื่อฝังปุ่ม Keyboard แถวล่าง (แก้ปัญหาเมนูโหลดไม่ขึ้น)
    sendReplyKeyboard(chatId);
    
  } catch (err) {}
}

function sendInlineMenu(chatId) {
  var payload = {
    "chat_id": chatId,
    "text": "📋 **เมนูบันทึกข้อมูล (สาขาตลาดบางใหญ่)**\nกรุณาคลิกเลือกรายการด้านล่างนี้ค่ะ:",
    "parse_mode": "Markdown",
    "reply_markup": JSON.stringify({
      "inline_keyboard": [
        [{"text": "🏪 ส่งรูปเข้างาน-ออกงาน(บางใหญ่)", "url": "https://docs.google.com/forms/d/e/1FAIpQLSdCJX4F2VIsbCAcLLw_KAVFVPL2SeJkLbomE58sGPiYIHn3Cw/viewform"}],
        [{"text": "📍 ส่งรูปการปิดการขาย(บางใหญ่)", "url": "https://docs.google.com/forms/d/e/1FAIpQLSeuJHLolpKag9r7KmIcrDhpn93t4yHgjWa6-stjfaOiphYY0A/viewform"}],       
        [{"text": "🧾 ส่งรูปหน้าสมุด-สลิปฝากเงินสด(บางใหญ่)", "url": "https://docs.google.com/forms/d/e/1FAIpQLSepyzX4jkAa_VqLn9ir221Rfkv4JVw0sfFuIQiShJE4PPVF5w/viewform"}],
        [{"text": "📦 เบิก-จ่ายของใช้(บางใหญ่)", "url": "https://docs.google.com/forms/d/e/1FAIpQLSfOVX27vCXjoI_dV_at5YwTseszP05bXpWOBE9IBJ3xUM3BQw/viewform"}],
        [{"text": "⚠️ แจ้งปัญหาการทำงาน(บางใหญ่)", "url": "https://docs.google.com/forms/d/e/1FAIpQLSfWCu5n5W16gOcYdiBvEqP6Kjb4wkurmijlX1ZoX9l9Qu13sQ/viewform"}]
      ]
    })
  };
  callTelegram(payload);
}


function sendReplyKeyboard(chatId) {
  var payload = {
    "chat_id": chatId,
    "text": "📱 ปุ่มเมนูแสดงที่ด้านล่างแล้วค่ะ (สาขาบางใหญ่)",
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