import { showCardsButton } from "./buttons.js";
import { removeIsClicked } from "./remove-add-is-clicked.js";
import { createButtons } from "./create-buttons.js";
import { getCards } from "./get-cards.js";

// global variables
const dropdopwn = document.querySelector(".js-dropdown");

// buttons container
const buttonsContainer = document.querySelector(".js-buttons-container");

// select dropdopwn menu
export function changeDropdown(data){



  // GLOBAL VARIABESL FRO THE FUNCTION
  const commonCardsList = getCards(data, "common");
  const rareCardsList = getCards(data, "rare");
  const epicCardsList = getCards(data, "epic");
  const legendaryCardsList = getCards(data, "legendary");
  const championCardsList = getCards(data, "champion");

  // total cards element in html
  const totalCards = document.querySelector(".js-total-cards");



  // if when loading, drown down shows the rarities
  if(dropdopwn.value === "all rarities"){

    
    createButtons("8", buttonsContainer);
    removeIsClicked();

    const firstButton = document.getElementsByClassName("js-button-page")[0];

    firstButton.classList.add("is-clicked")

    console.log(firstButton)
    
    // load the 15 cards when page loads
    showCardsButton(data, firstButton.textContent, dropdopwn.value, true);


    buttonsContainer.addEventListener("click", event=>{
      const button = event.target.closest("button");
      if(!button){
        return
      }

      showCardsButton(data, button, dropdopwn.value);

      removeIsClicked()

      button.classList.add("is-clicked");

    });

  }

  // event listener change - all, common, epic ...
  dropdopwn.addEventListener("change", ()=>{

    if(dropdopwn.value==="common"){

      totalCards.textContent = commonCardsList.length;
      

      createButtons("2", buttonsContainer);
      removeIsClicked();
      const firstButton = document.getElementsByClassName("js-button-page")[0];
      firstButton.classList.add("is-clicked")
      console.log(firstButton)

      console.log(dropdopwn.value)

      // load default cards when loading
      showCardsButton(data, firstButton.textContent, dropdopwn.value, true);



      firstButton.classList.add("is-clicked");

      buttonsContainer.addEventListener("click", event=>{
        const button = event.target.closest("button");
        if(!button){
          return;
        }

        showCardsButton(data, button, dropdopwn.value);

        // remove is clicked class
        removeIsClicked();

        button.classList.add("is-clicked");
        
      })
    }else if(dropdopwn.value==="all rarities"){

      createButtons("8", buttonsContainer);
      const firstButton = document.getElementsByClassName("js-button-page")[0];

      // remove is clicked class
      removeIsClicked();

      showCardsButton(data, firstButton.textContent, "all rarities", true)

      // add class is-clicked to the fist button when loaded
      firstButton.classList.add("is-clicked")

      console.log(dropdopwn.value)

    }else if(dropdopwn.value === "rare"){

      totalCards.textContent = rareCardsList.length;

      createButtons("2", buttonsContainer)
      const firstButton = document.getElementsByClassName("js-button-page")[0];

      console.log("rare");
      showCardsButton(data, firstButton.textContent, dropdopwn.value, true);

      // remove class
      removeIsClicked()

      // add the first button with class is clicked
      firstButton.classList.add("is-clicked");



      buttonsContainer.addEventListener("click", event=>{
        const button = event.target.closest("button");
        if(!button){
          return;
        }
        showCardsButton(data, button, dropdopwn.value);

        // remove is clicked class
        removeIsClicked();

        button.classList.add("is-clicked");
        
      })


    }else if(dropdopwn.value === "epic"){

      totalCards.textContent = epicCardsList.length;

      createButtons("3", buttonsContainer);
      const firstButton = document.getElementsByClassName("js-button-page")[0];
      console.log(dropdopwn.value);
      showCardsButton(data, firstButton.textContent, dropdopwn.value, true);

      // remove class
      removeIsClicked();
      // add the first button with class is clicked
      firstButton.classList.add("is-clicked");


      buttonsContainer.addEventListener("click", event=>{
        const button = event.target.closest("button");
        if(!button){
          return;
        }
        showCardsButton(data, button, dropdopwn.value);

        // remove is clicked class
        removeIsClicked();

        button.classList.add("is-clicked");
        
      })
      
    }else if(dropdopwn.value === "legendary"){

      totalCards.textContent = legendaryCardsList.length;

      createButtons("2", buttonsContainer);
      const firstButton = document.getElementsByClassName("js-button-page")[0];
      console.log(dropdopwn.value);
      showCardsButton(data, firstButton.textContent, dropdopwn.value, true);
      removeIsClicked();
      firstButton.classList.add("is-clicked");

      buttonsContainer.addEventListener("click", event=>{
        const button = event.target.closest("button");
        if(!button){
          return;
        }
        showCardsButton(data, button, dropdopwn.value);

        // remove is clicked class
        removeIsClicked();

        button.classList.add("is-clicked");
        
      })
      

    }else if(dropdopwn.value === "champion"){

      totalCards.textContent = championCardsList.length;

      createButtons("1", buttonsContainer);
      const firstButton = document.getElementsByClassName("js-button-page")[0];
      console.log(dropdopwn.value)
      showCardsButton(data, firstButton.textContent, dropdopwn.value, true);

      removeIsClicked();
      firstButton.classList.add("is-clicked");

      buttonsContainer.addEventListener("click", event=>{
        const button = event.target.closest("button");
        if(!button){
          return;
        }
        showCardsButton(data, button, dropdopwn.value);

        // remove is clicked class

        button.classList.add("is-clicked");
        
      })

    }

  })

}


