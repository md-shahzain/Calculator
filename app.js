    var display = document.getElementById("display");

    function append(char) {
      display.value += char;
    }

    function clearDisplay() {
      display.value = "";
    }

    function deleteChar() {
      display.value = display.value.slice(0, -1);
    }

    function calculate() {
      var exp = display.value
      var operators = ["+" , "-" , "*" , "/"];

      for(var i = 0; i< exp.lenght -1 ; i++){
        var current = exp[i];
        var next = [i + 1];
        
        if(operators.indexOf(current) !== -1 && operators.indexOf(next) !== -1){
          display.value = "Error"
          return
        }
      }
      try{
        display.value = eval(exp);
      }catch{
        display.value ="Error"
      }
    }