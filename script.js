const openBtn = document.getElementById('openBtn');
const bgm = document.getElementById('bgm');
const message = document.getElementById('message');
const text = document.getElementById('text');
const photo = document.getElementById('photo');

const sentences = [
  "Hai sayangkuu sii gemeshh💕",
  "Hari ini hari spesial kamuu tauu,ciee yang tambah tua 🎂",
  "maaf yaa blum bisa jadi pacar yng terbaik buat kamuu,but i tried my best for u 🥰",
  "smoga makinn dewasa dan makinn sayang sm kluarga dan akuu juga 💖",
  "pacarku hebaaatt bangeeett,makasih ya udah mau bertahan sejauh waktu berjalan sampai usia kamu yang sekarang ini💕",
  "do you know? god loves you so much, jadi jangan pernah berfikir kalo kamu sendirian ya? 💞",
  "I LOOOVEEE YOUUUU, aku ga espect bisa kenal orang sebaikkk, segantenggg, dan selucuuu kamuuu❤️",
  "makasiii yaa udah lahir di dunia, makasiii udah bertahan sama dunia yang kadang suka jahat inii💕",
  "makasiii udah mau jadi rumah buat aku disiniii,wyatb💕"
];

openBtn.addEventListener('click', () => {
  openBtn.style.display = 'none';
  message.classList.remove('hidden');
  startTypewriter(sentences);
  startConfetti();

  bgm.currentTime = 0; // mulai dari awal setiap kali tombol diklik
  bgm.play(); // mulai musik
});


function startTypewriter(lines) {
  let i = 0;
  // Tampilkan foto dulu
  photo.classList.remove('hidden');
  setTimeout(() => photo.classList.add('show'), 100);

  // Setelah itu mulai teks
  function typeLine() {
    if (i < lines.length) {
      let line = lines[i];
      let j = 0;
      text.innerHTML += "<br>";
      function typeChar() {
        if (j < line.length) {
          text.innerHTML += line.charAt(j);
          j++;
          setTimeout(typeChar, 60);
        } else {
          i++;
          setTimeout(typeLine, 700);
        }
      }
      typeChar();
    }
  }
  typeLine();
}


// Confetti animation
const canvas = document.getElementById('confetti');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let confettis = [];

function createConfetti() {
  const colors = ['#ff5f6d', '#ffc371', '#ff9a9e', '#fbc2eb', '#a18cd1'];
  for (let i = 0; i < 100; i++) {
    confettis.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      r: Math.random() * 6 + 2,
      color: colors[Math.floor(Math.random() * colors.length)],
      speed: Math.random() * 3 + 1
    });
  }
}

function drawConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  confettis.forEach(c => {
    ctx.beginPath();
    ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
    ctx.fillStyle = c.color;
    ctx.fill();
    c.y += c.speed;
    if (c.y > canvas.height) c.y = -10;
  });
  requestAnimationFrame(drawConfetti);
}

function startConfetti() {
  createConfetti();
  drawConfetti();
}
