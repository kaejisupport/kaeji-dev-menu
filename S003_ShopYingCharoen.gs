var token = "8678446255:AAH00ejzY-9ozYY6Sey5adRv7_Hxq79R418";

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var chatId = data.message ? data.message.chat.id : data.callback_query.message.chat.id;
    
    // 1. ส่งข้อความแรก: ปุ่ม Inline (Link)
    sendInlineMenu(chatId);
    
    // 2. ส่งข้อความที่สอง: เพื่อตั้งค่าปุ่ม Keyboard แถวล่าง
    sendReplyKeyboard(chatId);
    
  } catch (err) {}
}

// ฟังก์ชันส่งปุ่มลิงก์ใต้ข้อความ
function sendInlineMenu(chatId) {
  var payload = {
    "chat_id": chatId,
    "text": "📋 **เมนูบันทึกข้อมูล (สาขาตลาดยิ่งเจริญ)**\nกรุณาคลิกเลือกรายการด้านล่างนี้ค่ะ:",
    "parse_mode": "Markdown",
    "reply_markup": JSON.stringify({
      "inline_keyboard": [
        [{"text": "🏪 ส่งรูปเข้างาน-ออกงาน", "url": "https://docs.google.com/forms/d/e/1FAIpQLSeM4pdj3ZrJoFF0IFHvl5F4kZJElHGAh9L3M6RPQLQXdkz0qw/viewform"}],
        [{"text": "📍 ส่งรูปการปิดการขาย", "url": "https://docs.google.com/forms/d/e/1FAIpQLSeLzQZCLEr52tEoImNRRKyMa-ssRLonK3EKKApcaH2b7y1cmA/viewform"}],
        [{"text": "🧾 สมุดรูปหน้าสมุด-สลิปฝากเงินสด", "url": "https://docs.google.com/forms/d/e/1FAIpQLSeN5R2tg4hOH885PEutQBZA2xCcFKAbGdtQimw0g8q5E_ySQw/viewform"}],
        [{"text": "📦 เบิก-จ่ายของใช้", "url": "https://docs.google.com/forms/d/e/1FAIpQLSfpUmyUTC_6t2mDOKpsxj7jy14l3zPt3DryKE0FDpyVsOLWFw/viewform"}],
        [{"text": "⚠️ แจ้งปัญหาการทำงาน", "url": "https://docs.google.com/forms/d/e/1FAIpQLSeUbGsLjypNpRefln-Qsn9_QX-5igVfIqQYoi8Ri4IMjTRDFA/viewform"}]

      ]
    })
  };
  callTelegram(payload);
}



// ฟังก์ชันส่งปุ่มเมนูแถวล่าง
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



	ตลาดยิ่งเจริญ
	S003
ส่งรูปเข้างาน-ออกงาน	https://docs.google.com/forms/d/e/1FAIpQLSeM4pdj3ZrJoFF0IFHvl5F4kZJElHGAh9L3M6RPQLQXdkz0qw/viewform?usp=sharing&ouid=110435574378163396484
ส่งรูปการปิดการขาย	https://docs.google.com/forms/d/e/1FAIpQLSeLzQZCLEr52tEoImNRRKyMa-ssRLonK3EKKApcaH2b7y1cmA/viewform?usp=sharing&ouid=110435574378163396484
สมุดรูปหน้าสมุด-สลิปฝากเงินสด	https://docs.google.com/forms/d/e/1FAIpQLSeN5R2tg4hOH885PEutQBZA2xCcFKAbGdtQimw0g8q5E_ySQw/viewform?usp=sharing&ouid=110435574378163396484
เบิก-จ่ายของใช้	https://docs.google.com/forms/d/e/1FAIpQLSfpUmyUTC_6t2mDOKpsxj7jy14l3zPt3DryKE0FDpyVsOLWFw/viewform?usp=sharing&ouid=110435574378163396484
แจ้งปัญหาการทำงาน	https://docs.google.com/forms/d/e/1FAIpQLSeUbGsLjypNpRefln-Qsn9_QX-5igVfIqQYoi8Ri4IMjTRDFA/viewform?usp=sharing&ouid=110435574378163396484


// TRIGGER URL Do Must Run
https://api.telegram.org/bot
8678446255:AAH00ejzY-9ozYY6Sey5adRv7_Hxq79R418
/setWebhook?url=
https://script.google.com/macros/s/AKfycbwRvDwtcz55yzjUuU8WvTy8jxgT70WBqgRQlfglLHkLdSBQ_s5tNwtwtJJ4RpAwT4it/exec

