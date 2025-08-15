//getting the submit btn
let btnSubmit = document.querySelector(".btn");
//getting the main div
let mainDiv = document.querySelector(".main");
//getting thethank you div
let thankDiv = document.querySelector(".thank-you");
//getting the rating paragraph
let ratingPar = document.querySelector(".thank-par");
//adding eventlistner to submit btn
btnSubmit.addEventListener("click",displayDiv);
//comparing the number btn to see which one is click
let btns = document.querySelectorAll(".nobtn1")
btns.forEach((btn) => {
    btn.addEventListener("click" ,() => {
        if (btn.innerText == 1) {
            ratingPar.innerText = "You selected 1 out of 5 "
        }
        else if (btn.innerText == 2){
            ratingPar.innerText = "You selected 2 out of 5 "
        }
        else if (btn.innerText == 3) {
            ratingPar.innerText = "You selected 3 out of 5 "
        }
        else if (btn.innerText == 4) {
            ratingPar.innerText = "You selected 4 out of 5 "
        }
        else if (btn.innerText == 5) {
            ratingPar.innerText = "You selected 5 out of 5 "
        }
         else {
            ratingPar.innerText = "please select a number from 1 to 5"
        }

    }) 
    
});


//function for submit btn
function displayDiv() {
    mainDiv.style.display = "none"
    thankDiv.style.display = "block"

}