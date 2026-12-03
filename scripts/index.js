console.log('Happy developing ✨')
let user_input = 0;
const paper = (document.querySelector(".paper-container"));
const rock = (document.querySelector(".rock-container"));
const scissors = (document.querySelector(".scissors-container"));
const result_text = (document.querySelector(".result-text"))
const AI = (document.querySelector(".AI"))
const log = (document.querySelector(".list"))
paper.addEventListener("click", () => {
    user_input = 1;
    rules(user_input);
});
rock.addEventListener("click", () => {
    user_input = 2;
    rules(user_input);
});
scissors.addEventListener("click", () => {
    user_input = 3;
    rules(user_input);
});

function rules(user_input) {
    const new_log = (document.createElement("li"))
    let random_num = (Math.floor(Math.random()*3)) + 1;
    console.log(random_num);
    if (random_num == 1){
        AI.textContent = "Computer chose Paper!"
    }if (random_num == 2) {
        AI.textContent = "Computer chose Rock!"
    } if (random_num == 3) {
        AI.textContent = "Computer chose Scissors!"
    }
    let status = "You Win";
    if (user_input - 1 === random_num || (user_input === 1 && random_num === 3)) {
        status = "You Lose"
    }
    if (user_input === random_num) {
        status = "It's a Tie"
    }
    result_text.textContent = status;
    new_log.textContent = status;
    new_log.style.color = "white"
    log.prepend(new_log)
    result_text.style.visibility = "visible";
    AI.style.visibility = "visible";
    log.parentElement.style.visibility = "visible"
    return status;
}