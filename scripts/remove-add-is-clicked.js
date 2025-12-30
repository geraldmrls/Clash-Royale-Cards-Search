
// global variable for the buttons container

export function removeIsClicked(){
  const buttonsPage = document.querySelectorAll(".js-button-page");
  buttonsPage.forEach(button=>{
    button.classList.remove("is-clicked");

  })

}