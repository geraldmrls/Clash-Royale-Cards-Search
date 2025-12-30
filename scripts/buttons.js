import { renderCards } from "./render-cards.js";
import { getCards } from "./get-cards.js";


export function showCardsButton(data, button, rarities, automaticLoad){

  const rareCardsList = getCards(data, "rare");
  const epicCardsList = getCards(data, "epic");
  const legendaryCardsList = getCards(data, "legendary");
  const championCardsList = getCards(data, "champion");

  // load the 15 cards when page loads
  if(rarities === "all rarities" && automaticLoad === true){
    renderCards(data, "0", "14", rarities);
    document.querySelector(".js-current-displayed-cards").textContent = 15;
  }else if (rarities === "common" && automaticLoad === true){
    renderCards(data, "0", "14", rarities);
    document.querySelector(".js-current-displayed-cards").textContent = 15;
  }else if(rarities === "rare" && automaticLoad === true){
    renderCards(data, "0", "14", rarities);
    document.querySelector(".js-current-displayed-cards").textContent = 15;
  }else if(rarities === "epic" && automaticLoad === true){
    renderCards(data, "0", "14", rarities)
    document.querySelector(".js-current-displayed-cards").textContent = 15;
  }else if(rarities === "legendary" && automaticLoad === true){
    renderCards(data, "0", "14", rarities)
    document.querySelector(".js-current-displayed-cards").textContent = 15;
  }else if (rarities === "champion" && automaticLoad === true){
    renderCards(data, "0", "7", rarities);
    document.querySelector(".js-current-displayed-cards").textContent = 15;

  }


  if(button.textContent === "1"){

    if(championCardsList.length===8){
      renderCards(data, "0", "7", rarities)
    }

    renderCards(data, "0", "14", rarities);
    document.querySelector(".js-current-displayed-cards").textContent = 15;

  }else if (button.textContent === "2"){

    if(rareCardsList.length>=30){
      renderCards(data, "15", "30", rarities)
    }

    if(legendaryCardsList.length>15){
      renderCards(data, "15", "20", rarities);
    }

    renderCards(data, "15", "29", rarities);

    document.querySelector(".js-current-displayed-cards").textContent = 29;

  }else if (button.textContent === "3"){

    if(epicCardsList.length>=30){
      renderCards(data, "29", "33", rarities);
    }

    renderCards(data, "30", "44", rarities);
    document.querySelector(".js-current-displayed-cards").textContent = 45;

  }else if (button.textContent === "4"){

    renderCards(data, "45", "59", rarities);
    document.querySelector(".js-current-displayed-cards").textContent = 59;

  }else if (button.textContent === "5"){

    renderCards(data, "60", "74", rarities);
    document.querySelector(".js-current-displayed-cards").textContent = 75;

  }else if (button.textContent === "6"){

    renderCards(data, "75", "89", rarities);
    document.querySelector(".js-current-displayed-cards").textContent = 90;

  }else if (button.textContent === "7"){

    renderCards(data, "90", "104", rarities);
    document.querySelector(".js-current-displayed-cards").textContent = 105;

  }else if (button.textContent === "8"){

    renderCards(data, "105", "120", rarities);
    document.querySelector(".js-current-displayed-cards").textContent = 121;

  }
};