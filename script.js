const drawBtn = document.getElementById("draw");
const result = document.getElementById("result");

drawBtn.addEventListener("click", () => {
  const quantity = Number(document.getElementById("quantity").value);
  const min = Number(document.getElementById("min").value);
  const max = Number(document.getElementById("max").value);
  const noRepeat = document.getElementById("noRepeat").checked;

  if (min >= max || quantity <= 0) {
    result.textContent = "Valores inválidos.";
    return;
  }

  const numbers = [];

  while (numbers.length < quantity) {
    const random = Math.floor(Math.random() * (max - min + 1)) + min;

    if (noRepeat && numbers.includes(random)) continue;

    numbers.push(random);
  }

  result.textContent = `Resultado: ${numbers.join(", ")}`;
});
