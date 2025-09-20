let i = 0;
        function addText(){
            i++;
          window.document.getElementById("waza").innerHTML = " Bem vindo!! ";
            console.log("hello word")

        }
        function changeColor() {
              
            window.document.getElementById("waza").style.color = "red"
            
            window.alert("Voce clicou duas vezes!!")
            const btn = document.querySelector('button')
            btn.style.backgroundColor = 'red';
             window.document.getElementById("waza").innerHTML = " cuidado!! ";
               
        }
   