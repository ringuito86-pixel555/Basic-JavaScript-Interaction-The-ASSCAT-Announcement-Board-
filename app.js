const input = document.getElementById('msgInput');
const box = document.getElementById('outputBox');
const btn = document.getElementById('postBtn');

function postAnnouncement() {
  const val = input.value.trim();
  if (!val) {
    box.innerText = '⚠ Please type a message first.';
    box.classList.add('empty');
    return;
  }
  box.innerText = val;
  box.classList.remove('empty');
  input.value = '';
  input.focus();
}

btn.addEventListener('click', postAnnouncement);

input.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') postAnnouncement();
});