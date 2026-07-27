// =====================================
// 🌸 Mother Dearest
// Final Script Version
// =====================================


// ==========================
// Navigation
// ==========================


function startApp(){

    confetti();

    document.getElementById("opening")
    .classList.remove("active");


    document.getElementById("welcome")
    .classList.add("active");

}



function continueToHome(){

    document.querySelectorAll(".screen")
    .forEach(screen=>{
        screen.classList.remove("active");
    });


    document.getElementById("home")
    .classList.add("active");

}



function openPage(page){

    document.querySelectorAll(".screen")
    .forEach(screen=>{
        screen.classList.remove("active");
    });


    document.getElementById(page)
    .classList.add("active");



    if(page === "hug"){
        showMessage();
    }


    if(page === "prayer"){
        showPrayer();
    }


    if(page === "letter"){
        showLetter();
    }


    if(page === "funny"){
        showFunny();
    }


    if(page === "needhug"){
        needAHug();
    }


    if(page === "blessing"){
        todaysBlessing();
    }


    if(page === "night"){
        goodnight();
    }

}



function goHome(){

    document.querySelectorAll(".screen")
    .forEach(screen=>{
        screen.classList.remove("active");
    });


    document.getElementById("home")
    .classList.add("active");

}



// ==========================
// 🌸 Flower Petals
// ==========================


function confetti(){

    const flowers = [
        "🌸",
        "🌷",
        "✨",
        "💗"
    ];


    for(let i = 0; i < 50; i++){


        let petal = document.createElement("div");


        petal.className = "confetti";


        petal.innerHTML =
        flowers[Math.floor(Math.random()*flowers.length)];


        petal.style.left =
        Math.random()*100 + "vw";


        petal.style.animationDelay =
        Math.random()*3 + "s";


        petal.style.fontSize =
        (Math.random()*15 + 15) + "px";



        document.body.appendChild(petal);



        setTimeout(()=>{

            petal.remove();

        },5000);


    }

}



// ==========================
// ✨ Typewriter Effect
// ==========================


function typeWriter(element, text){


    element.textContent = "";


    let i = 0;


    let typing = setInterval(()=>{


        element.textContent += text.charAt(i);


        i++;


        if(i >= text.length){

            clearInterval(typing);

        }


    },25);


}



// ==========================
// Random Generator
// ==========================


function randomItem(array){

    return array[
        Math.floor(Math.random()*array.length)
    ];

}



// =====================================
// 🌸 MESSAGE GENERATOR SYSTEM
// =====================================


let previousMessages = {};



function randomItem(array){

    return array[
        Math.floor(Math.random()*array.length)
    ];

}



function generateText(type, parts){

    let result;


    do{

        result =

        randomItem(parts.opening)

        + "\n\n"

        + randomItem(parts.middle)

        + "\n\n"

        + randomItem(parts.ending);


    } while(result === previousMessages[type]);


    previousMessages[type] = result;


    return result;

}




// =====================================
// 💛 LITTLE HUGS
// =====================================


const hugGenerator = {


opening:[

"Mummmmmm ❤️",

"Hi Inyaa Elijah 🌸",

"My beautiful mum 🤍",

"A little reminder for you today 💛"

],


middle:[

"Thank you for every sacrifice, every prayer, and every little thing you do for me.",

"Your love has shaped the person I am today. I hope you always know how grateful I am.",

"Even when I don't say it enough, I notice everything you do.",

"You have spent so much time caring for everyone else. Remember to take care of yourself too."

],


ending:[

"Luku luku you forever ❤️",

"Love always, your Betsy 🌸",

"Your Kamum forever 😂❤️"

]


};



function showMessage(){

typeWriter(

document.getElementById("hugText"),

generateText("hug", hugGenerator)

);

}






// =====================================
// 😂 BETSY MOMENTS
// =====================================


const funnyGenerator = {


opening:[

"Mummmmmm 😂",

"Okay Mum listen 😭",

"Inyaa Elijah, your daughter has something to say ❤️"

],


middle:[

"I know I act grown but let's be honest... I'll always be your baby 😂",

"Thank you for surviving all my dramatic moments because wow... you deserve an award 😭",

"I may pretend I don't need advice, but I secretly listen to you."

],


ending:[

"Your Betsy loves you ❤️",

"Luku luku you 😂",

"Forever your Kamum 🌸"

]


};



function showFunny(){

typeWriter(

document.getElementById("funnyText"),

generateText("funny", funnyGenerator)

);

}
// =====================================
// 🙏 PRAYER CORNER GENERATOR
// =====================================


const prayerGenerator = {


opening:[

"🙏 Lord, today I lift up Inyaa Elijah.",

"🙏 Heavenly Father, thank You for my mum.",

"🙏 God, I pray for the woman who has prayed for me my whole life.",

"🙏 Dear God, please watch over my mother today."

],


middle:[

"Give her strength when life feels difficult and remind her that she is deeply loved.",

"Bless her heart with peace, her home with joy, and her days with happiness.",

"Protect her, guide her steps, and give her the same love she gives to everyone else.",

"May she always feel Your presence and know that she is never walking alone."

],


ending:[

"Amen ❤️",

"In Jesus' name, Amen 🙏",

"May God continue to bless and protect her. Amen 🤍",

"With love from Betsy ❤️"

]


};



function showPrayer(){

typeWriter(

document.getElementById("prayerText"),

generateText("prayer", prayerGenerator)

);

}
// =====================================
// 💌 LETTER
// =====================================


function showLetter(){

let letter =

`Mummmmmm ❤️


I know I don't always say it enough...


But thank you.


Thank you for every prayer,
every sacrifice,
every correction,
and every moment you chose me.


Thank you for loving every version of me,
even the stubborn ones 😂.


No matter how old I become,

I'll always be your Kamum.


Luku luku you forever ❤️


— Betsy`;


typeWriter(

document.getElementById("letterText"),

letter

);

}






// =====================================
// 🤗 NEED A HUG GENERATOR
// =====================================


const needHugGenerator = {


opening:[

"🤗 Come here Mum ❤️",

"🌸 Take a little break",

"💛 A hug from Betsy",

"🤍 For the difficult days"

],


middle:[

"If today feels heavy, remember you don't have to carry everything alone.",

"You spend so much time being strong for everyone else. Remember you deserve rest too.",

"Even when I am not beside you, my love and prayers are always with you.",

"Take a deep breath. You are loved, appreciated and never forgotten."

],


ending:[

"📖 Isaiah 41:10\nFear not, for I am with you.",

"📖 Psalm 46:10\nBe still, and know that I am God.",

"❤️ Betsy\n\nLuku luku you forever."

]


};



function needAHug(){

typeWriter(

document.getElementById("hugNeedText"),

generateText("needhug", needHugGenerator)

);

}





// =====================================
// ✨ TODAY'S BLESSING GENERATOR
// =====================================


const blessingGenerator = {


opening:[

"✨ Mummmmmm ❤️",

"🌸 Inyaa Elijah",

"💛 A little blessing for you today"

],


middle:[

"Remember that you are doing better than you think. God sees every effort you make.",

"Today is a new day filled with new grace, new strength and new blessings.",

"Never forget how much your love and sacrifices mean to everyone around you.",

"Take things one step at a time. God is walking with you."

],


ending:[

"📖 Lamentations 3:22-23\nHis mercies are new every morning.\n\n🙏 May God bless your day.\n\n❤️ Betsy",

"📖 Philippians 4:13\nI can do all things through Christ who strengthens me.\n\n❤️ You are always in my prayers.",

"📖 Jeremiah 29:11\nFor I know the plans I have for you, declares the Lord.\n\n🌸 May your heart always find peace."

]


};



function todaysBlessing(){

typeWriter(

document.getElementById("blessingText"),

generateText("blessing", blessingGenerator)

);

}





// =====================================
// 🌙 GOODNIGHT GENERATOR
// =====================================


const nightGenerator = {


opening:[

"🌙 Goodnight, Inyaa Elijah",

"✨ Sleep peacefully, Mum",

"🤍 Before you close your eyes..."

],


middle:[

"Thank you for everything you do. Rest knowing you are deeply loved.",

"Leave today's worries in God's hands and allow your heart to rest.",

"I hope you sleep peacefully knowing your Betsy loves you more than words can say.",

"Tomorrow is another beautiful chance to experience God's blessings."

],


ending:[

"📖 Psalm 4:8\nI will lie down and sleep in peace, for You alone, Lord, make me dwell in safety.\n\n❤️ Luku luku you.\n\n— Betsy",

"📖 Psalm 91:11\nFor He will command His angels concerning you.\n\n❤️ Sleep well Mum.",

"📖 Numbers 6:24-26\nThe Lord bless you and keep you.\n\n❤️ Goodnight Inyaa Elijah."

]


};



function goodnight(){

typeWriter(

document.getElementById("nightText"),

generateText("night", nightGenerator)

);

}