/* Music: one tiny controller. Owns the <audio>, the mute button, and "duck for video". */
window.Music = (() => {
  "use strict";

  const TARGET_VOLUME = 0.7;
  const audio = document.querySelector("#music");
  const button = document.querySelector("#mute");

  let started = false;
  let broken = false; // the file failed to load: stay silent, keep the button hidden
  let userMuted = false;
  let videosPlaying = 0;
  let fadeTimer;

  function fadeTo(target, ms) {
    clearInterval(fadeTimer);
    const from = audio.volume;
    const steps = 24;
    let step = 0;
    fadeTimer = setInterval(() => {
      step += 1;
      audio.volume = Math.min(1, Math.max(0, from + ((target - from) * step) / steps));
      if (step < steps) return;
      clearInterval(fadeTimer);
      if (target === 0) audio.pause();
    }, ms / steps);
  }

  function sync() {
    if (!started) return;
    if (!userMuted && videosPlaying === 0) {
      audio.play().catch(() => {});
      fadeTo(TARGET_VOLUME, 1500);
    } else {
      fadeTo(0, 600);
    }
  }

  function renderButton() {
    button.setAttribute("aria-pressed", String(userMuted));
    button.setAttribute("aria-label", userMuted ? "Unmute music" : "Mute music");
    button.textContent = "\u266A";
  }

  function init(src) {
    if (!src) return;
    audio.src = src;
    audio.volume = 0;
    // Missing/broken file: quietly go silent instead of showing a dead button.
    audio.addEventListener("error", () => { broken = true; button.hidden = true; started = false; });
    button.addEventListener("click", () => { userMuted = !userMuted; renderButton(); sync(); });
    renderButton();
  }

  /** Must be called from inside a user gesture (the "Tap to open" click). */
  function start() {
    if (!audio.src || broken) return;
    started = true;
    button.hidden = false;
    sync();
  }

  /** Call with true when a video starts, false when it pauses/ends. */
  function duckForVideo(isPlaying) {
    videosPlaying = Math.max(0, videosPlaying + (isPlaying ? 1 : -1));
    sync();
  }

  return { init, start, duckForVideo };
})();
