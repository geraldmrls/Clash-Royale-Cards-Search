import { getCards } from "./get-cards.js";

export function renderCards(data, start, end, rarity){

  start = Number(start);
  end = Number(end)

  if(rarity === "all rarities"){
    if(start===0 && end===14){
      let dataHTML = "";
      for(let index = start; index<=end; index++){
        dataHTML+= saveDataHtml(data, dataHTML, index)
      }

      document.querySelector(".js-cards-grid").innerHTML = dataHTML;
      
    }else if (start === 15 && end === 29){
      let dataHTML = "";
      for(let index = start; index<=end; index++){
        dataHTML+= saveDataHtml(data, dataHTML, index)
      }

      document.querySelector(".js-cards-grid").innerHTML = dataHTML;
    }else if (start === 30 && end === 44){
      let dataHTML = "";
      for(let index = start; index<=end; index++){
        dataHTML+= saveDataHtml(data, dataHTML, index)
      }

      document.querySelector(".js-cards-grid").innerHTML = dataHTML;
    }else if (start === 45 && end === 59){
      let dataHTML = "";
      for(let index = start; index<=end; index++){
        dataHTML+= saveDataHtml(data, dataHTML, index)
      }

      document.querySelector(".js-cards-grid").innerHTML = dataHTML;
    }else if (start === 60 && end === 74){
      let dataHTML = "";
      for(let index = start; index<=end; index++){
        dataHTML+= saveDataHtml(data, dataHTML, index)
      }

      document.querySelector(".js-cards-grid").innerHTML = dataHTML;
    }else if (start === 75 && end === 89){
      let dataHTML = "";
      for(let index = start; index<=end; index++){
        dataHTML+= saveDataHtml(data, dataHTML, index)
      }

      document.querySelector(".js-cards-grid").innerHTML = dataHTML;
    }else if (start === 90 && end === 104){
      let dataHTML = "";
      for(let index = start; index<=end; index++){
        dataHTML+= saveDataHtml(data, dataHTML, index)
      }

      document.querySelector(".js-cards-grid").innerHTML = dataHTML;
    }else if (start === 105 && end === 120){
      let dataHTML = "";
      for(let index = start; index<=end; index++){
        dataHTML+= saveDataHtml(data, dataHTML, index)
      }

      document.querySelector(".js-cards-grid").innerHTML = dataHTML;
    }
  }else if (rarity === "common"){

    
    // from getcommongards
    const commonCardsList = getCards(data, "common");
    const commonCardsListLength = commonCardsList.length;

    if(start === 0 && end === 14){
      if(start>=commonCardsListLength){
        return;
      }
      let commonCardsHTML = "";
      for(let index = start; index<=end; index++){
        commonCardsHTML+=saveCardsHTML(commonCardsList, index);
      }
      document.querySelector(".js-cards-grid").innerHTML = commonCardsHTML;

    }else if(start === 15 && end === 29){
      if(start>=commonCardsListLength){
        return;
      }
      let commonCardsHTML = "";
      for(let index = start; index <= end-1; index++){
        commonCardsHTML+=saveCardsHTML(commonCardsList, index);
      }
      document.querySelector(".js-cards-grid").innerHTML = commonCardsHTML;
    }


  }else if(rarity === "rare"){
    // from getCards
    const rareCardsList = getCards(data, "rare");
    const rareCardsListLength = rareCardsList.length;

    if(start === 0 && end === 14){
      if(start>=rareCardsListLength){
        return;
      }
      let rareCardsHTML = "";
      for(let index = start; index<=end; index++){
        rareCardsHTML+=saveCardsHTML(rareCardsList, index);
      }
      document.querySelector(".js-cards-grid").innerHTML = rareCardsHTML;

    }else if(start === 15 && end === 30){

      if(start>=rareCardsListLength){
        return;
      }
      let rareCardsHTML = "";
      for(let index = start; index <= end-1; index++){
        rareCardsHTML+=saveCardsHTML(rareCardsList, index);
      }
      document.querySelector(".js-cards-grid").innerHTML = rareCardsHTML;
    }
  }else if(rarity === "epic"){
    // from getCards
    const epicCardsList = getCards(data, "epic")
    const epicCardsListLength = epicCardsList.length;

    if(start === 0 && end === 14){
      if(start>=epicCardsListLength){
        return;
      }

      let epicCardsHTML = "";
      for(let index = start; index<=end; index++){
        epicCardsHTML+=saveCardsHTML(epicCardsList, index);
      }

      document.querySelector(".js-cards-grid").innerHTML = epicCardsHTML;

    }else if(start === 15 && end === 29){

      if(start>=epicCardsListLength){
        return;
      }
      let epicCardsHTML = "";
      for(let index = start; index <= end-1; index++){
        epicCardsHTML+=saveCardsHTML(epicCardsList, index);
      }
      document.querySelector(".js-cards-grid").innerHTML = epicCardsHTML;

    }else if(start === 29 && end === 33 ){
      if(start>=epicCardsListLength){
        return;
      }

      let epicCardsHTML="";
      for(let index = start; index<=end-1; index++){
        epicCardsHTML+=saveCardsHTML(epicCardsList, index);
      }

      document.querySelector(".js-cards-grid").innerHTML = epicCardsHTML;
    }

  }else if(rarity === "legendary"){
    const legendaryCardsList = getCards(data, "legendary");
    const legendaryCardsListLength = legendaryCardsList.length;
    console.table(legendaryCardsList);

    if(start === 0 && end === 14){
      if(start>=legendaryCardsListLength){
        return;
      }

      let legendaryCardsHTML = "";
      for(let index = start; index<=end; index++){
        legendaryCardsHTML+=saveCardsHTML(legendaryCardsList, index);
      }

      document.querySelector(".js-cards-grid").innerHTML = legendaryCardsHTML;

    }else if(start === 15 && end === 20){
      if(start>=legendaryCardsListLength){
        return;
      }
      let legendaryCardsHTML="";
      for(let index = start; index<=end; index++){
        legendaryCardsHTML+=saveCardsHTML(legendaryCardsList, index)
      }
      document.querySelector(".js-cards-grid").innerHTML = legendaryCardsHTML;
    }

  }else if (rarity === "champion"){
    const championCardsList = getCards(data, "champion");
    const championCardsListLength = championCardsList.length;

    if (start === 0 && end === 7){
      if(start>=championCardsListLength){
      return;
      }

      let championCardsHTML = "";
      for(let index = start; index<=end; index++){
        championCardsHTML+=saveCardsHTML(championCardsList, index);
      }

      document.querySelector(".js-cards-grid").innerHTML = championCardsHTML;

    }



  }



}

// for all the cards - rarity: all rarities
function saveDataHtml(data, dataHTML, index){

  return `
    <div class="card rarity-${data.items[index].rarity.toLowerCase()}">
      <img class="card-image" src="${data.items[index].iconUrls.medium}">
      <div class="card-name-level-container">
        <p class="card-name">${data.items[index].name}</p>
        <span class="card-level">Lv ${data.items[index].maxLevel}</span>
      </div>
      <div class="card-stats">
        <span class="card-elixir-cost">${data.items[index].elixirCost}</span>
        
        <p class="card-rarity">
          ${(data.items[index].rarity).toUpperCase()}
        </p>


      </div>
    </div>
  `
}

// save html cards data for all type of cards depending on parameter nameofcardslist
function saveCardsHTML(nameOfCardList, index){

  return `
    <div class="card rarity-${nameOfCardList[index].rarity.toLowerCase()}">
      <img class="card-image" src="${nameOfCardList[index].iconUrls.medium}">
      <div class="card-name-level-container">
        <p class="card-name">${nameOfCardList[index].name}</p>
        <span class="card-level">Lv ${nameOfCardList[index].maxLevel}</span>
      </div>
      <div class="card-stats">
        <span class="card-elixir-cost">${nameOfCardList[index].elixirCost}</span>
        
        <p class="card-rarity">
          ${(nameOfCardList[index].rarity).toUpperCase()}
        </p>


      </div>
    </div>
  `

}



 