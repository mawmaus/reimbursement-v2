'use strict';

// Closed page (closed.html): follow the user's saved theme and language, like
// offline.js. Self-contained so it works without the app's bundles.
(function () {
  function get(key) { try { return localStorage.getItem(key) || ''; } catch (e) { return ''; } }

  var theme = get('reimb.theme');
  if (theme === 'light' || theme === 'dark') document.documentElement.setAttribute('data-theme', theme);

  var IDS = ['cTitle', 'cText', 'cLabel', 'cDate', 'cTime', 'cThanks'];
  var STR = {
    id: ['Sedang dalam pembaruan besar', 'Portal Reimbursement ditutup untuk sementara.', 'Pengumuman selanjutnya', '9 Desember 2026', 'Pukul 15.00', 'Terima kasih atas kesabaran Anda.'],
    ms: ['Kemas kini besar sedang dijalankan', 'Portal Reimbursement ditutup buat sementara waktu.', 'Pengumuman selanjutnya', '9 Disember 2026', '3:00 petang', 'Terima kasih atas kesabaran anda.'],
    th: ['อยู่ระหว่างการอัปเดตครั้งใหญ่', 'พอร์ทัลเบิกค่าใช้จ่ายปิดให้บริการชั่วคราว', 'ประกาศเพิ่มเติม', '9 ธันวาคม 2026', 'เวลา 15:00 น.', 'ขอบคุณที่อดทนรอ'],
    vi: ['Đang có bản cập nhật lớn', 'Cổng hoàn ứng chi phí tạm thời đóng.', 'Thông báo tiếp theo', 'Ngày 9 tháng 12 năm 2026', '15:00', 'Cảm ơn bạn đã kiên nhẫn chờ đợi.'],
    km: ['កំពុងធ្វើបច្ចុប្បន្នភាពធំ', 'វិបផតថលសំណងចំណាយត្រូវបានបិទជាបណ្តោះអាសន្ន។', 'សេចក្តីជូនដំណឹងបន្ថែម', 'ថ្ងៃទី 9 ខែធ្នូ ឆ្នាំ 2026', 'ម៉ោង 3:00 រសៀល', 'សូមអរគុណចំពោះការអត់ធ្មត់របស់អ្នក។'],
    fil: ['May malaking update na isinasagawa', 'Pansamantalang sarado ang Reimbursement Portal.', 'Susunod na anunsyo', 'Disyembre 9, 2026', '3:00 PM', 'Salamat sa iyong pasensya.']
  };
  var lang = get('reimb.lang') || (navigator.language || 'en').toLowerCase().split('-')[0];
  if (lang === 'tl') lang = 'fil';
  var s = STR[lang];
  if (!s) return;
  document.documentElement.lang = lang;
  IDS.forEach(function (id, i) { document.getElementById(id).textContent = s[i]; });
})();
