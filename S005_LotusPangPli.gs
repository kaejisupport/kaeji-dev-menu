var token = "8629298795:AAE0DXaL_rhE9fhFtKx3ZB0hsCy2ik6CO0M"; // Token S005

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
    "text": "📋 **เมนูบันทึกข้อมูล (สาขาโลตัส บางพลี)**\nกรุณาคลิกเลือกรายการด้านล่างนี้ค่ะ:",
    "parse_mode": "Markdown",
    "reply_markup": JSON.stringify({
      "inline_keyboard": [
        [{"text": "🏪 ส่งรูปเข้างาน-ออกงาน", "url": "https://docs.google.com/forms/d/e/1FAIpQLSfM_g9k4y2daBB1p8OCscvCSA1qNgSgI7T0x2wWguEN5hOE8w/viewform"}],
        [{"text": "📍 ส่งรูปการปิดการขาย", "url": "https://docs.google.com/forms/d/e/1FAIpQLSftMzYEwTUzu7nhXp8-hARFU3_myfTk9BzDVgE6hr8x3g6w5A/viewform"}],
        [{"text": "🧾 สมุดรูปหน้าสมุด-สลิปฝากเงินสด", "url": "https://docs.google.com/forms/d/e/1FAIpQLSevSKW6GxuSfgOI7m-x0YirQMs2swOOVSUGyKOiXYc07zhm-A/viewform"}],
        [{"text": "📦 เบิก-จ่ายของใช้", "url": "https://docs.google.com/forms/d/e/1FAIpQLSehbFcLnUsZ4pC31xFeAygKu_-6pxfTv3xkDN0OSSHLkw6hbA/viewform"}],
        [{"text": "⚠️ แจ้งปัญหาการทำงาน", "url": "https://docs.google.com/forms/d/e/1FAIpQLSf2WJ0M9PkaRrekP7enq8YyFC1y3_vvOE9jMBcrY8u8vBpmbg/viewform"}]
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



	โลตัส บางพลี
	S005
ส่งรูปเข้างาน-ออกงาน	https://docs.google.com/forms/d/e/1FAIpQLSfM_g9k4y2daBB1p8OCscvCSA1qNgSgI7T0x2wWguEN5hOE8w/viewform?usp=sharing&ouid=110435574378163396484
ส่งรูปการปิดการขาย	https://docs.google.com/forms/d/e/1FAIpQLSftMzYEwTUzu7nhXp8-hARFU3_myfTk9BzDVgE6hr8x3g6w5A/viewform?usp=sharing&ouid=110435574378163396484
สมุดรูปหน้าสมุด-สลิปฝากเงินสด	https://docs.google.com/forms/d/e/1FAIpQLSevSKW6GxuSfgOI7m-x0YirQMs2swOOVSUGyKOiXYc07zhm-A/viewform?usp=sharing&ouid=110435574378163396484
เบิก-จ่ายของใช้	https://docs.google.com/forms/d/e/1FAIpQLSehbFcLnUsZ4pC31xFeAygKu_-6pxfTv3xkDN0OSSHLkw6hbA/viewform?usp=sharing&ouid=110435574378163396484
แจ้งปัญหาการทำงาน	https://docs.google.com/forms/d/e/1FAIpQLSf2WJ0M9PkaRrekP7enq8YyFC1y3_vvOE9jMBcrY8u8vBpmbg/viewform?usp=sharing&ouid=110435574378163396484



// TRIGGER URL Do Must Run
https://api.telegram.org/bot
8629298795:AAE0DXaL_rhE9fhFtKx3ZB0hsCy2ik6CO0M
/setWebhook?url=
https://script.google.com/macros/s/AKfycbyhvMoMS1lG91W3CdAObBlzrlsA_whWjeyDNrsAFiu9HcJ4aI2FQNvfWiofu5BiOOik/exec
