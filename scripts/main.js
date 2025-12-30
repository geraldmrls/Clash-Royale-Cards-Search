
import { changeDropdown } from "./drompdown-menu.js";




fetch("http://localhost:3000/cards")
  .then(response => response.json())
  .then(data => {
    
    // change drop down menu values function - dropdown-menu.js - loads default cards if dropdown menu has all-rarities value by default when page loads
    changeDropdown(data)

    // show data in the console
    console.log(data)
    




  }).catch(error => console.error(error)
);


