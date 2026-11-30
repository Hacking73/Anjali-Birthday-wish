const screens = [...document.querySelectorAll('.screen')];
const passcode = [];
let secretCode = '1234';
let popped = 0;

function showScreen(id) {
  screens.forEach(screen => screen.classList.toggle('active', screen.id === id));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
document.querySelectorAll('[data-next]').forEach(button => {
  button.addEventListener('click', () => showScreen(button.dataset.next));
});

const dots = document.getElementById('code-dots');
const codeMessage = document.getElementById('code-message');
function updateDots() { dots.textContent = [...Array(4)].map((_, i) => i < passcode.length ? '●' : '○').join(' '); }
document.getElementById('keypad').addEventListener('click', event => {
  const key = event.target.closest('button')?.dataset.key;
  if (!key) return;
  if (key === 'clear') passcode.pop();
  else if (key === 'enter') {
    if (passcode.join('') === secretCode) {
      codeMessage.textContent = 'Unlocked! ✨';
      showScreen('screen-welcome');
    } else {
      codeMessage.textContent = 'That code did not match. Try again!';
      passcode.length = 0;
    }
  } else if (passcode.length < 4) passcode.push(key);
  updateDots();
});

document.querySelectorAll('.balloon').forEach(balloon => {
  balloon.addEventListener('click', () => {
    if (balloon.classList.contains('popped')) return;
    balloon.classList.add('popped');
    popped++;
    const remaining = 4 - popped;
    document.getElementById('balloon-count').textContent = `${remaining} balloon${remaining === 1 ? '' : 's'} left`;
    if (remaining === 0) document.getElementById('balloon-next').classList.remove('hidden');
  });
});

document.getElementById('candle').addEventListener('click', () => {
  document.getElementById('candle').classList.add('blown');
  document.getElementById('wish-message').textContent = 'Your wish is on its way! ✨';
  document.getElementById('wish-next').classList.remove('hidden');
});

document.getElementById('gift-button').addEventListener('click', () => {
  document.getElementById('gift-button').textContent = '💝';
  document.getElementById('gift-message').textContent = 'Surprise! You deserve all the happiness in the world. Happy Birthday! 🎉';
  document.getElementById('replay-button').classList.remove('hidden');
});
document.getElementById('replay-button').addEventListener('click', () => {
  passcode.length = 0; popped = 0; updateDots();
  document.querySelectorAll('.balloon').forEach(b => b.classList.remove('popped'));
  document.getElementById('balloon-count').textContent = '4 balloons left';
  document.getElementById('balloon-next').classList.add('hidden');
  document.getElementById('candle').classList.remove('blown');
  document.getElementById('wish-next').classList.add('hidden');
  document.getElementById('gift-button').textContent = '🎁';
  document.getElementById('gift-message').textContent = 'Tap the gift to open it!';
  document.getElementById('replay-button').classList.add('hidden');
  showScreen('screen-passcode');
});

const settings = document.getElementById('settings');
document.getElementById('settings-toggle').addEventListener('click', () => settings.classList.toggle('open'));
document.getElementById('close-settings').addEventListener('click', () => settings.classList.remove('open'));
document.getElementById('save-settings').addEventListener('click', () => {
  const friend = document.getElementById('name-input').value.trim() || 'Best Friend';
  const sender = document.getElementById('sender-input').value.trim() || 'Your Friend';
  const newCode = document.getElementById('pass-input').value.trim();
  const letter = document.getElementById('letter-input').value.trim();
  if (/^\d{4}$/.test(newCode)) secretCode = newCode;
  else alert('Passcode must contain exactly 4 digits.');
  document.querySelectorAll('.friend-name').forEach(el => el.textContent = friend);
  document.querySelectorAll('.sender-name').forEach(el => el.textContent = sender);
  if (letter) document.getElementById('letter-text').textContent = letter;
  settings.classList.remove('open');
});

const hearts = document.getElementById('hearts');
function createHeart() {
  const heart = document.createElement('span');
  heart.className = 'heart'; heart.textContent = '♥';
  heart.style.left = `${Math.random() * 100}%`;
  heart.style.fontSize = `${12 + Math.random() * 18}px`;
  heart.style.animationDuration = `${7 + Math.random() * 5}s`;
  hearts.appendChild(heart);
  setTimeout(() => heart.remove(), 12000);
}
setInterval(createHeart, 900);
