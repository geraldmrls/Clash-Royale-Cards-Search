import { showCardsButton } from "./buttons.js";
import { removeIsClicked } from "./remove-add-is-clicked.js";

// global variables
const dropdopwn = document.querySelector(".js-dropdown");

const buttonsContainer = document.querySelector(".js-buttons-container");

// select class is-clicked to the fist button when loaded
const firstButton = document.getElementsByClassName("js-button-page")[0];

// select dropdopwn menu
export function changeDropdown(data){


  // if when loading, drown down shows the rarities
  if(dropdopwn.value === "all rarities"){

    removeIsClicked()

    console.log(dropdopwn.value);
    firstButton.classList.add("is-clicked");
    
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

      console.log(dropdopwn.value)

      // load default cards when loading
      showCardsButton(data, firstButton.textContent, dropdopwn.value, true);

      // remove is clicked class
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
    }else if(dropdopwn.value==="all rarities"){

      // remove is clicked class
      removeIsClicked();

      showCardsButton(data, firstButton.textContent, "all rarities", true)

      // add class is-clicked to the fist button when loaded
      firstButton.classList.add("is-clicked")

      console.log(dropdopwn.value)

    }else if(dropdopwn.value === "rare"){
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


