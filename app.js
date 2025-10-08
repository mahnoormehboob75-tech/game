
let guess = Math.floor(Math.random() * 20) + 1;

  
  let score = 2;

  
  function checkbutton() {
    let get = Number(document.getElementById("input").value);
    let Victory = document.getElementById("Victory");

   
    if (get  < score) {
      Victory.textContent = "Value is less";
    }
    else if (get > score) {
      Victory.textContent = "Value is greater";
    }
    else {
      Victory.textContent = "Current guess";
    }
  }

  function againuhandler() {
   
    document.getElementById("Victory").textContent = "Guess number...";
    document.getElementById("input").value = "";
  }

  function keyhandler() {
  }