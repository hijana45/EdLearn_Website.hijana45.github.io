function increaseProgress() {
  const bar = document.getElementById("progress");
  let width = parseInt(bar.style.width);
  if (width < 100) {
    width += 10;
    bar.style.width = width + "%";
  }
}
