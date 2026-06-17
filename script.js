const rides = [

`🎡 Ferris Wheel

At the highest point of the wheel, you can see how far this birthday journey has come.

19 days completed ❤️`,

`🎢 Roller Coaster

Just like a roller coaster, life has ups and downs.

But every ride becomes better with the right person beside you ❤️`,

`🎠 Carousel

Round and round it goes.

A reminder that happiness often comes from the little moments 🌸`,

`🎯 Game Zone

Achievement Unlocked:

Professional Smile Creator 😆❤️`,

`🎆 Fireworks Show

✨ GRAND FINALE ✨

Welcome to the happiest place made only for Shree ❤️

Thank you for being the inspiration behind this countdown 🎂`
];

function showRide(index){

document.getElementById("rideBox").innerHTML =
rides[index];

for(let i=0;i<20;i++){
createEffect();
}

}

function createEffect(){

const item =
document.createElement("div");

item.classList.add("float");

item.innerHTML =
["🎡","🎢","🎠","🎆","❤️","✨"][Math.floor(Math.random()*6)];

item.style.left =
Math.random()*100 + "vw";

item.style.animationDuration =
(Math.random()*3+4)+"s";

document.body.appendChild(item);

setTimeout(()=>{
item.remove();
},7000);

}