

export function createButtons(amount, buttonsContainer) {
  buttonsContainer.innerHTML = "";

  for (let index = 1; index <= amount; index++) {
    const button = document.createElement("button");
    button.classList.add("js-button-page");
    button.textContent = `${index}`;
    buttonsContainer.appendChild(button);
  }
}
