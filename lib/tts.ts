// Web Speech API helper. Used by TTSButton.
// All entry points are no-ops on the server.

let _voices: SpeechSynthesisVoice[] | null = null;

function loadVoices(): SpeechSynthesisVoice[] {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return [];
  if (_voices && _voices.length) return _voices;
  _voices = window.speechSynthesis.getVoices();
  return _voices;
}

if (typeof window !== "undefined" && "speechSynthesis" in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    _voices = window.speechSynthesis.getVoices();
  };
}

function pickVoice(lang: string): SpeechSynthesisVoice | undefined {
  const voices = loadVoices();
  // Prefer high-quality en-US voices when available.
  const preferred = [
    "Samantha",
    "Karen",
    "Microsoft Aria",
    "Google US English",
    "Alex",
  ];
  for (const name of preferred) {
    const match = voices.find(
      (v) => v.name.includes(name) && v.lang.toLowerCase().startsWith(lang.toLowerCase()),
    );
    if (match) return match;
  }
  return voices.find((v) => v.lang.toLowerCase().startsWith(lang.toLowerCase()));
}

export function isTTSSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export function speak(text: string, lang: string = "en-US"): void {
  if (!isTTSSupported() || !text) return;
  // Stop anything currently playing so taps feel responsive.
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang;
  utterance.rate = 0.9; // slightly slower for ESL learners
  utterance.pitch = 1;
  const voice = pickVoice(lang);
  if (voice) utterance.voice = voice;
  window.speechSynthesis.speak(utterance);
}

export function stopSpeaking(): void {
  if (!isTTSSupported()) return;
  window.speechSynthesis.cancel();
}
