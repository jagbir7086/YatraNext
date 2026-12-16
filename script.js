function updateClock() {
  const now = new Date();
  let hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;

  const timeString = `${hours}:${minutes}:${seconds} ${ampm}`;
  document.getElementById("clock").textContent = timeString;
}

updateClock();
setInterval(updateClock, 1000); 


document.querySelectorAll('[class^="text"]').forEach((textBlock, index) => {
  const h1 = textBlock.querySelector('h1');
  const h2 = textBlock.querySelector('h2');
  const line = textBlock.querySelector('div');

  gsap.from(h1, {
    y: 100,
    opacity: 0,
    duration: 1,
    delay: index * 0.2,
    ease: "power3.out"
  });

  gsap.from(h2, {
    y: 100,
    opacity: 0,
    duration: 1,
    delay: index * 0.2 + 0.2,
    ease: "power3.out"
  });

  if (line) {
    gsap.from(line, {
      scaleX: 0,
      transformOrigin: "left center",
      opacity: 0,
      duration: 0.8,
      delay: index * 0.2 + 0.4,
      ease: "power2.out"
    });
  }
});
