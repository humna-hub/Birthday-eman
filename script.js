const popup = document.getElementById("popup");
const popupText = document.getElementById("popupText");
const closePopup = document.getElementById("closePopup");

function showWish(text){
popupText.innerHTML = text;
popup.style.display = "flex";
} 

closePopup.onclick = function(){
popup.style.display = "none";
};
const pages = {
  home: document.getElementById("home"),
  letter: document.getElementById("letter"),
  album: document.getElementById("album"),
  wishes: document.getElementById("wishes"),
  end: document.getElementById("end")
};
const envelope = document.getElementById("envelope");
const toAlbum = document.getElementById("toAlbum");
const nextPhoto = document.getElementById("nextPhoto");

const music = document.getElementById("music");

const photo = document.getElementById("photo");
const caption = document.getElementById("caption");

const photos = [

{
image:"photo1.jpg",
caption:"🌷🤍 Every moment spent with you has been my favourite. 🥹✨🎀"
},

{
image:"photo2.jpg",
caption:"☀️🤍 The way you smile in every photo... I hope you know it lights up the room. 🥹✨🌷"
},

{
image:"photo3.jpg",
caption:"💐🤍 Some memories are too precious to ever fade... and you'll always be one of them. 🥹✨🎀"
}

];

let current = 0;

function showPage(page){

document.querySelectorAll(".page").forEach(p=>{
p.classList.remove("active");
});

page.classList.add("active");

}

envelope.addEventListener("click",()=>{

showPage(pages.letter);

music.play().catch(()=>{});

});

toAlbum.addEventListener("click",()=>{

showPage(pages.album);

});

nextPhoto.addEventListener("click",()=>{

current++;

if(current<photos.length){

photo.style.opacity="0";

setTimeout(()=>{

photo.src=photos[current].image;

caption.innerHTML=photos[current].caption;

photo.style.opacity="1";

},300);

}else{

showPage(pages.wishes);

}

});
const flower1 = document.getElementById("flower1");
const flower2 = document.getElementById("flower2");
const flower3 = document.getElementById("flower3");

let openedFlowers = 0;

flower1.addEventListener("click",()=>{
showWish("😂🤍 Your smile is honestly the cutest. Every moment I've spent with you has been filled with fun, laughter, and unforgettable memories. 🥹🌸 Thank you for always making life brighter. ✨ My biggest wish is that you always keep smiling and keep making everyone laugh, because you're our favorite little joker. 🤹🏻‍♀️😂💖 Happy Birthday! 🎂🤍");

flower1.style.opacity="0.5";
flower1.style.pointerEvents="none";

openedFlowers++;

checkFinished();

});

flower2.addEventListener("click",()=>{

showWish("🌸🤍 You're one of the kindest people I've ever met, and that's one of the things I love most about you. 🥹💖 Even when life gets busy, you've always made the people around you feel special. ✨ I absolutely love your silly side, your beautiful heart, and the way you make every moment more fun. 😂🎀 You're such a cutie and a complete haseena! 🌷👑 You truly deserve all the happiness, love, and success this world has to offer. 🌎💝 Never forget how amazing you are. 🫶🏻🤍 Happy Birthday! 🎂✨");

flower2.style.opacity="0.5";
flower2.style.pointerEvents="none";

openedFlowers++;

checkFinished();

});

flower3.addEventListener("click",()=>{

showWish("🌷🤍 Some people come into our lives and quietly become one of the best parts of it... and you're one of those people. 🥹💖 Thank you for being exactly who you are. Never change your beautiful heart. 🌸✨ I pray that every dream you carry in your heart comes true, and that life always gives you countless reasons to smile. 🌈🎀 No matter where life takes us, you'll always have a special place in my heart. 🫶🏻🤍 Happy Birthday, beautiful! 🎂👑💖");

flower3.style.opacity="0.5";
flower3.style.pointerEvents="none";

openedFlowers++;

checkFinished();

});

function checkFinished(){

if(openedFlowers===3){

setTimeout(()=>{

showPage(pages.end);

},800);

}

}