const ENDPOINT = "https://script.google.com/macros/s/AKfycbwa-rC6a4UBmfrulMjiIowuKqBODEckcSeBnxwPjrnhJrj4aw5uNvre7mri9FJhTowF/exec";

// 各設問に対し、1つだけ選択できるようにする
document.querySelectorAll('.survey-section').forEach(section => {
   const buttons = section.querySelectorAll('.option');
   buttons.forEach(btn => {
       btn.addEventListener('click', () => {
           buttons.forEach(b => b.classList.remove('selected'));
           btn.classList.add('selected');
       });
   });
});

function collectPayload() {
   const payload = {};
   document.querySelectorAll('.survey-section[data-question]').forEach(sec => {
       const key = sec.getAttribute('data-question');
       const selected = sec.querySelector('.option.selected');
       payload[key] = selected ? selected.getAttribute('data-value') : '';
   });
   console.log(payload);
   return payload;
}

function validate(payload) {
   const required = ['group', 'age', 'favorite', 'times'];
   const missing = required.filter(k => !payload[k]);
   if (missing.length) {
       alert('未回答の設問があります。すべて選択してください。');
       return false;
   }
   return true;
}

document.getElementById('submitBtn').addEventListener('click', async () => {
   const payload = collectPayload();
   if (!validate(payload)) return;
   const btn = document.getElementById('submitBtn');
   btn.disabled = true; btn.textContent = '送信中…';
   try {
       const res = await fetch(ENDPOINT, {
           method: 'POST',
           mode: 'no-cors',
           headers: { 'Content-Type': 'text/plain;charset=utf-8' },
           body: JSON.stringify(payload)
       });
   } catch (e) {
       console.error(e);
       alert('通信エラーが発生しました');
   } finally {
       btn.disabled = false; btn.textContent = '送信しました！';
   }
});
