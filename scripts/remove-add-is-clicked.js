
// global variable for the buttons container
const buttonsPage = document.querySelectorAll(".js-button-page");

export function removeIsClicked(){
  

  buttonsPage.forEach(button=>{
    button.classList.remove("is-clicked");

  })

}