// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "You leapt from crumbling bridges, watching cityscapes turn to dust", time: 34 },
  { text: "Filming helicopters crashing in the ocean from way above", time: 44 },
  { text: "Got the music in you, baby, tell me why", time: 55 },
  { text: "Got the music in you, baby, tell me why", time: 60 },
  { text: "You've been locked in here forever, and you just can't say goodbye", time: 65 },
  { text: "Kisses on the foreheads of the lovers wrapped in your arms", time: 76 },
  { text: "You've been hiding them in hollowed-out pianos left in the dark", time: 85 },
  { text: "Got the music in you, baby, tell me why", time: 96 },
  { text: "Got the music in you, baby, tell me why", time: 101 },
  { text: "You've been locked in here forever, and you just can't say goodbye", time: 105 },
  { text: "Your lips, my lips", time: 118 },
  { text: "Apocalypse", time: 120 },
  { text: "Your lips, my lips", time: 127 },
  { text: "Apocalypse", time: 130 },
  { text: "Go and sneak us through the rivers", time: 137 },
  { text: "Flood is rising up on your knees", time: 144 },
  { text: "Oh, please", time: 145 },
  { text: "Come out and haunt me, I know you want me", time: 148 },
  { text: "Come out and haunt me", time: 153 },
  { text: "Sharing all your secrets with each other, since you were kids", time: 157 },
  { text: "Sleeping soundly with the locket that she gave you clutched in your fist", time: 167 },
  { text: "Got the music in you, baby, tell me why", time: 177 },
  { text: "Got the music in you, baby, tell me why", time: 181 },
  { text: "You've been locked in here forever, and you just can't say goodbye", time: 187 },
  { text: "You've been locked in here forever, and you just can't say goodbye", time: 207 },
  { text: "Oh, when you're all alone", time: 237 },
  { text: "I will reach for you", time: 240 },
  {text: "When you're feeling low", time: 245},
  {text: "I will be there too.", time: 255},
];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 5
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);