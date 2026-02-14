const noBtn = document.getElementById("noBtn");

// كل مرة تضغط على الزر يتحرك عشوائياً

noBtn.addEventListener("click", () => {

  const maxX = window.innerWidth - noBtn.offsetWidth;

  const maxY = window.innerHeight - noBtn.offsetHeight;

  const randomX = Math.random() * maxX;

  const randomY = Math.random() * maxY;

  noBtn.style.left = randomX + "px";

  noBtn.style.top = randomY + "px";

});

// إنشاء القلوب العائمة في الخلفية

for (let i = 0; i < 30; i++) {

  const heart = document.createElement("div");

  heart.classList.add("heart");

  heart.innerHTML = "❤";

  heart.style.left = Math.random() * 100 + "vw";

  heart.style.fontSize = (Math.random() * 20 + 15) + "px";

  heart.style.animationDuration = (Math.random() * 5 + 5) + "s";

  document.body.appendChild(heart);

}