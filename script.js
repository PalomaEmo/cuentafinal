const countdownElement = document.getElementById("countdown");

// Fecha objetivo
const targetDate = new Date("2026-04-20T00:00:00").getTime();

function formatUnit(value) {
  return String(value).padStart(2, '0');
}

function updateCountdown() {
  const now = new Date().getTime();
  const distance = targetDate - now;

  if (distance <= 0) {
    countdownElement.innerHTML = `
      <span class="digit">00</span><span class="separator">:</span>
      <span class="digit">00</span><span class="separator">:</span>
      <span class="digit">00</span><span class="separator">:</span>
      <span class="digit">00</span>
    `;
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((distance / (1000 * 60)) % 60);
  const seconds = Math.floor((distance / 1000) % 60);

  countdownElement.innerHTML = `
    <span class="digit">${formatUnit(days)}</span><span class="separator">:</span>
    <span class="digit">${formatUnit(hours)}</span><span class="separator">:</span>
    <span class="digit">${formatUnit(minutes)}</span><span class="separator">:</span>
    <span class="digit">${formatUnit(seconds)}</span>
  `;
}

setInterval(updateCountdown, 1000);
updateCountdown();
