const popup = document.getElementById("popup");
const music = document.getElementById("bgMusic");

popup.addEventListener("click", () => {
  popup.style.display = "none";
  music.volume = 0;
  music.play();

  let vol = 0;
  const fade = setInterval(() => {
    if (vol < 0.6) {
      vol += 0.02;
      music.volume = vol;
    } else {
      clearInterval(fade);
    }
  }, 100);
});