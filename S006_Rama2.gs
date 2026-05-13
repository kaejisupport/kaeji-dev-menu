var token = "8773351788:AAHKC1DDkDTxEoiAD4rZLvHnnYGJMFNacRI"; // Token S006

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
    "text": "📋 **เมนูบันทึกข้อมูล (สาขาเซ็นทรัล พระราม 2)**\nกรุณาคลิกเลือกรายการด้านล่างนี้ค่ะ:",
    "parse_mode": "Markdown",
    "reply_markup": JSON.stringify({
      "inline_keyboard": [
        [{"text": "🏪 ส่งรูปเข้างาน-ออกงาน", "url": "https://docs.google.com/forms/d/e/1FAIpQLSfxvQotus3JgFGscqg3M6TTVnibWh5cVnQzJU7wmzQRnLSFgQ/viewform"}],
        [{"text": "📍 ส่งรูปการปิดการขาย", "url": "https://docs.google.com/forms/d/e/1FAIpQLSfYkL5rrrBgPKpUdJ9u_GceSH_wf6M35O7oChlfQ7MsMCy3wQ/viewform"}],
        [{"text": "🧾 สมุดรูปหน้าสมุด-สลิปฝากเงินสด", "url": "https://docs.google.com/forms/d/e/1FAIpQLSe3KixleQzkuCyeRf6DJqGd7yJ3idd8Add1LDFqYdd9qHBXFA/viewform"}],
        [{"text": "📦 เบิก-จ่ายของใช้", "url": "https://docs.google.com/forms/d/e/1FAIpQLScjnP5qBZVlmQHXE6P6MUMpfMXFy6Uba4xAau9EJe67KJ3E6A/viewform"}],
        [{"text": "⚠️ แจ้งปัญหาการทำงาน", "url": "https://docs.google.com/forms/d/e/1FAIpQLSf55CQ3t2yjD1lxHRHl_Nt3NM-5FJWksj4Thg3b--akWLTQzQ/viewform"}]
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

	เซ็นทรัล พระราม 2
	S006
ส่งรูปเข้างาน-ออกงาน	https://docs.google.com/forms/d/e/1FAIpQLSfxvQotus3JgFGscqg3M6TTVnibWh5cVnQzJU7wmzQRnLSFgQ/viewform?usp=sharing&ouid=110435574378163396484
ส่งรูปการปิดการขาย	https://docs.google.com/forms/d/e/1FAIpQLSfYkL5rrrBgPKpUdJ9u_GceSH_wf6M35O7oChlfQ7MsMCy3wQ/viewform?usp=sharing&ouid=110435574378163396484
สมุดรูปหน้าสมุด-สลิปฝากเงินสด	https://docs.google.com/forms/d/e/1FAIpQLSe3KixleQzkuCyeRf6DJqGd7yJ3idd8Add1LDFqYdd9qHBXFA/viewform?usp=sharing&ouid=110435574378163396484
เบิก-จ่ายของใช้	https://docs.google.com/forms/d/e/1FAIpQLScjnP5qBZVlmQHXE6P6MUMpfMXFy6Uba4xAau9EJe67KJ3E6A/viewform?usp=sharing&ouid=110435574378163396484
แจ้งปัญหาการทำงาน	https://docs.google.com/forms/d/e/1FAIpQLSf55CQ3t2yjD1lxHRHl_Nt3NM-5FJWksj4Thg3b--akWLTQzQ/viewform?usp=sharing&ouid=110435574378163396484




// TRIGGER URL Do Must Run
https://api.telegram.org/bot
8773351788:AAHKC1DDkDTxEoiAD4rZLvHnnYGJMFNacRI
/setWebhook?url=
https://script.google.com/macros/s/AKfycby176b9-RkvPIblW-Isofw2xKd3LQZTFBCNxbIDETUXpkr1xJXLscR4zwKI3MwtErJv3g/exec