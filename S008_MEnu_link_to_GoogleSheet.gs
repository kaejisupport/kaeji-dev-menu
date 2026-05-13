var token = "8731391716:AAG6Gqr7vvw_BXv1Lrtx6jvDjunXhWLxp8Y"; // Token ศาลายา

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var chatId = data.message ? data.message.chat.id : data.callback_query.message.chat.id;
    
    // 1. ส่งข้อความแรกพร้อมปุ่ม Inline (ปุ่มลิงก์สาขาศาลายา)
    sendInlineMenu(chatId);
    
    // 2. ส่งข้อความที่สองเพื่อฝังปุ่ม Keyboard แถวล่าง (แก้ปัญหาเมนูโหลดไม่ขึ้น)
    sendReplyKeyboard(chatId);
    
  } catch (err) {}
}

function sendInlineMenu(chatId) {
  var payload = {
    "chat_id": chatId,
    "text": "📋 **เมนูบันทึกข้อมูล (สาขาเซ็นทรัล ศาลายา)**\nกรุณาคลิกเลือกรายการด้านล่างนี้ค่ะ:",
    "parse_mode": "Markdown",
    "reply_markup": JSON.stringify({
      "inline_keyboard": [
        [{"text": "🏪 ส่งรูปเข้างาน-ออกงาน", "url": "https://docs.google.com/forms/d/e/1FAIpQLSea4BGd5f2VOC0mxAOoXyKOiWslm3WdOk0852K81z1AqbEZ0A/viewform"}],
        [{"text": "📍 ส่งรูปการปิดการขาย", "url": "https://docs.google.com/forms/d/e/1FAIpQLSceTynu0WhWeouWLQ8zAam7jQCx_-vVSkmTHeeSOdXiMN5Rdg/viewform"}],
        [{"text": "🧾 สมุดรูปหน้าสมุด-สลิปฝากเงินสด", "url": "https://docs.google.com/forms/d/e/1FAIpQLSfTFmaL1xotcbwbYU9DX1u3heIEqdfCsUBy39XL42SDzx5PQg/viewform"}],
        [{"text": "📦 เบิก-จ่ายของใช้", "url": "https://docs.google.com/forms/d/e/1FAIpQLSdySXpnD7HmUVR_VH0x6YnKopA8A2gk0UZ-MD-clo24iql0vA/viewform"}],
        [{"text": "⚠️ แจ้งปัญหาการทำงาน", "url": "https://docs.google.com/forms/d/e/1FAIpQLSfODi-5ZtPEI6rluqfv7qQqghOBIDyHNzuOb5E7N6NLwRZp2g/viewform"}]
      ]
    })
  };
  callTelegram(payload);
}

function sendReplyKeyboard(chatId) {
  var payload = {
    "chat_id": chatId,
    "text": "📱 ปุ่มเมนูแสดงที่ด้านล่างแล้วค่ะ (สาขาศาลายา)",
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


	เซ็นทรัล ศาลายา
	S008
ส่งรูปเข้างาน-ออกงาน	https://docs.google.com/forms/d/e/1FAIpQLSfODi-5ZtPEI6rluqfv7qQqghOBIDyHNzuOb5E7N6NLwRZp2g/viewform?usp=sharing&ouid=110435574378163396484
ส่งรูปการปิดการขาย	https://docs.google.com/forms/d/e/1FAIpQLSceTynu0WhWeouWLQ8zAam7jQCx_-vVSkmTHeeSOdXiMN5Rdg/viewform?usp=sharing&ouid=110435574378163396484
สมุดรูปหน้าสมุด-สลิปฝากเงินสด	https://docs.google.com/forms/d/e/1FAIpQLSfTFmaL1xotcbwbYU9DX1u3heIEqdfCsUBy39XL42SDzx5PQg/viewform?usp=sharing&ouid=110435574378163396484
เบิก-จ่ายของใช้	https://docs.google.com/forms/d/e/1FAIpQLSdySXpnD7HmUVR_VH0x6YnKopA8A2gk0UZ-MD-clo24iql0vA/viewform?usp=sharing&ouid=110435574378163396484
แจ้งปัญหาการทำงาน	https://docs.google.com/forms/d/e/1FAIpQLSfODi-5ZtPEI6rluqfv7qQqghOBIDyHNzuOb5E7N6NLwRZp2g/viewform?usp=sharing&ouid=110435574378163396484


https://api.telegram.org/bot8731391716:AAG6Gqr7vvw_BXv1Lrtx6jvDjunXhWLxp8Y/setWebhook?url=
https://script.google.com/macros/s/AKfycbwTPSqsG3J69d8lPg_cBbLCYpXodbkPamGWBzPuJ2HxlzxApKksEk1ZgtfkQsbjAw/exec