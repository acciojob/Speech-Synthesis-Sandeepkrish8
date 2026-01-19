const voicesSelect = document.getElementById("voices");
const rate = document.getElementById("rate");
const pitch = document.getElementById("pitch");
const textArea = document.getElementById("text");
const speakBtn = document.getElementById("speak");
const stopBtn = document.getElementById("stop");

const synth = window.speechSynthesis;
let voices = [];
let utterance;

function loadVoices() {
  voices = synth.getVoices();
  voicesSelect.innerHTML = "";

  voices.forEach((voice, index) => {
    const option = document.createElement("option");
    option.value = index;
    option.textContent = `${voice.name} (${voice.lang})`;
    voicesSelect.appendChild(option);
  });
}

synth.onvoiceschanged = loadVoices;

function speak() {
  if (!textArea.value.trim()) return;

  synth.cancel();

  utterance = new SpeechSynthesisUtterance(textArea.value);
  utterance.voice = voices[voicesSelect.value];
  utterance.rate = rate.value;
  utterance.pitch = pitch.value;

  synth.speak(utterance);
}

speakBtn.addEventListener("click", speak);

stopBtn.addEventListener("click", () => {
  synth.cancel();
});

voicesSelect.addEventListener("change", () => {
  if (synth.speaking) speak();
});
