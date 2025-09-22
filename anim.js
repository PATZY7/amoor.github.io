// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyricsContainer = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
const lyricsText = [
  "Mi vida tuvo un cambio de ritmo",
  "Ahora, siento que nada es lo mismo",
  "Me caí del cielo en este abismo",
  "Nadie tuvo ojos para mí, no",
  "Pero tú me viste diferente",
  "A lo que ve el resto de la gente",
  "Quiero que te quedes para siempre",
  "Y no te quieras ir de acá",
  "Tú me viste diferente",
  "A lo que ve el resto de la gente",
  "Quiero que te quedes para siempre",
  "Y no te quieras ir de acá",
  "Dicen que la vida se va en un suspiro",
  "No sé cuántas se me habrán ido contigo",
  "Pase lo que pase, mai, contás conmigo",
  "Sos una razón más por la cual respiro",
  "Y no querías nada, por eso, te di todo",
  "Para que te quedaras y no quedarme solo",
  "Porque tú me viste diferente",
  "A lo que ve el resto de la gente",
  "Quiero que te quedes para siempre",
  "Y no te quieras ir de acá",
  "Tú me viste diferente",
  "A lo que ve el resto de la gente",
  "Quiero que te quedes para siempre",
  "Y no te quieras ir de acá",
  "(Porque tú me viste diferente)",
  "(Quédate, quédate, quédate, quédate)",
  "(Quédate, quédate, quédate, quédate)",
  "(Quédate, quédate, quédate, quédate)",
];

// Genera los tiempos de inicio y fin para cada línea
const lyricsData = lyricsText.map((text, i) => ({
  start: 14 + i * 4,
  end: 14 + (i + 1) * 4,
  text,
}));

// Animar las letras sincronizadas con el audio
function updateLyrics() {
  var currentTime = audio.currentTime;
  var currentLine = lyricsData.find(
    (line) => currentTime >= line.start && currentTime < line.end
  );

  if (currentLine) {
    lyricsContainer.style.opacity = 1;
    lyricsContainer.innerHTML = currentLine.text;
  } else {
    lyricsContainer.style.opacity = 0;
    lyricsContainer.innerHTML = "";
  }
}

// Usar el evento timeupdate para mejor sincronización
audio.addEventListener("timeupdate", updateLyrics);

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