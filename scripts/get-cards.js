

export function getCards(data, rarity){
  const commonCardsList = [];
  const rareCardsList = [];
  const epicCardsList = [];
  const legendaryCardsList = [];
  const championCardsList = [];

  // common cards
  if(rarity === "common"){
    data.items.forEach(card=>{
      if(card.rarity === "common"){
        saveCardsToList(commonCardsList, card) 
      }
    });

    return commonCardsList;
    // rare cards
  }else if (rarity === "rare"){
    data.items.forEach(card=>{
      if(card.rarity === "rare"){
        saveCardsToList(rareCardsList, card)
      }
    });
    return rareCardsList;
  }else if (rarity === "epic"){
    data.items.forEach(card=>{
      if(card.rarity === "epic"){
        saveCardsToList(epicCardsList, card);
      }
    });
    return epicCardsList;

  }else if(rarity === "legendary"){
    data.items.forEach(card=>{
      if(card.rarity === "legendary"){
        saveCardsToList(legendaryCardsList, card);
      }
    });
    return legendaryCardsList;

  }else if(rarity === "champion"){
    data.items.forEach(card=>{
      if(card.rarity === "champion"){
        saveCardsToList(championCardsList, card);
      }
    });
    return championCardsList;

  }

}

function saveCardsToList(nameOfList, card){
  return nameOfList.push({
    name: card.name,
    rarity: card.rarity,
    iconUrls: {
      evolutionMedium: card.iconUrls.evolutionMedium,
      heroMedium: card.iconUrls.heroMedium,
      medium: card.iconUrls.medium
    },
    elixirCost: card.elixirCost ?? "?",
    maxLevel: card.maxLevel
  });
}