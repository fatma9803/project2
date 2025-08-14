 function* tipGenerator() {
    let tips = [
      "Stay hydrated",
      "Take regular breaks",
      "Get enough sleep",
      "Practice coding daily",
      "Read more books",
      "Exercise regularly",
      "Eat healthy food",
      "Keep a positive mindset",
      "Learn something new",
      "Plan your day ahead"
    ];
    
    let i = 0;
    while (true) { 
     if (i>= tips.length) {
  i = 0;
}
yield tips[i];

      i++;
    }
  }

  let outputDiv = document.getElementById("output");

 
  document.getElementById("showAll").addEventListener("click", () => {
    outputDiv.innerHTML = "";
    let tempGen = tipGenerator();
    let count = 0;
    for (let tip of tempGen) {
      outputDiv.innerHTML += tip + "<br>";
      count++;
      if (count >= 10) break; 
    }
  });

  
  document.getElementById("showTimeout").addEventListener("click", () => {
    outputDiv.innerHTML = "";
    let gen = tipGenerator(); 
    let count = 0;

    function showTip() {
      let { value } = gen.next();
      outputDiv.innerHTML = value;
      count++;
      if (count < 10) { 
        setTimeout(showTip, 3000);  
      }
    }

    showTip(); 
  });