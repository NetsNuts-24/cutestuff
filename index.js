const obj = document.querySelector("img");
obj.addEventListener("click", handleClick);

function handleClick(){
    var audio = new Audio("hehe.mp3");
    audio.play();
}
