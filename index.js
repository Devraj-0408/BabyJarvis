let box = document.querySelector(".box");
let btn = document.querySelector("button");

const speakFunc = (input) =>{
    let speakInput = new SpeechSynthesisUtterance(input);

    window.speechSynthesis.speak(speakInput);
}
window.onload = () =>{
    speakFunc("Hello i'm your virtual assistant");
}

const greetingFunc = () =>{
    let data = new Date();
    let hour = date.getHours();

    if(hour>=0 && hour<12)
    {
        speakFunc("good morning");
    }
    else if(hour>=12 && hour<16){
        speakFunc("good afternoon");
    }
    else{
        speakFunc("good evening");
    }
}

const startVoiceInput = () =>{
    if ('webkitSpeechRecognition' in window)
    {
        let reco= new webkitSpeechRecognition();
        reco.lang = 'en-IN';
        reco.onresult =(e) =>{
            let spokenText=e.results[0][0].transcript;
            handleCommands(spokenText)
            box.classList.remove("btn-box");
    btn.innerHTML = ' <i class="fa-solid fa-microphone-lines-slash"></i>';
        }
        reco.start();
    }
    else{
        alert("your browser dose not supoorted....!")
    }
}
btn.onclick = () =>{
    box.classList.add("btn-box");
    btn.innerHTML = '<i class="fa-solid fa-microphone-lines"></i>';
    startVoiceInput();
}

const handleCommands = (command) =>{
    console.log(command);
    if (command.includes("hello")||command.includes("hey")||command.includes("hii")){
        speakFunc("Hello sir how can help you..!");
    }
    else if (command.includes("hu r u")||command.includes("developed")){
        speakFunc("i am Ai virtual assistant, Devloped By Devraj Jawari....! ");
    }
    else if (command.includes("doing")||command.includes("doing")){
        speakFunc("ohoooo...! what can i do..? ");
    }
    else if (command.includes("CSK Ka Baap kaun")||command.includes("CSK")){
        speakFunc("Afcorse Mumbai Indians");
    }
    else if (command.includes("what is your name")||command.includes("name")||command.includes("make")){
        speakFunc("hello i'm Jarvis.., Devloped By Devraj Jawari.! how can i help you..?");
    }
    else if (command.includes("birth date")||command.includes("name")||command.includes("make")){
        speakFunc("hello My name is Baby, Devloped By Devraj Jawari..! My Birth Date Is 16 March 2025");
    }
    else if (command.includes("calculator")||command.includes("cal")){
        speakFunc("Welcome to calculator");
        window.open("calculator://");
    }
    else if (command.includes("open YouTube")||command.includes("YouTube")||command.includes("video")){
        speakFunc("welcome to YouTube....!");
        window.open("https://www.YouTube.com/");
    }
    else if (command.includes("open Google")||command.includes("Google")||command.includes("Google.com")){
        speakFunc("welcome to Google....!");
        window.open("https://www.Google.com/");
    }
    else if (command.includes("open Instagram")||command.includes("Instagram")||command.includes("Instagram.com")){
        speakFunc("welcome to Instagram....!");
        window.open("https://www.Instagram.com/");
    }
    else if (command.includes("open Facebook")||command.includes("Facebook")||command.includes("Facebook.com")){
        speakFunc("welcome to facebook....!");
        window.open("https://www.Facebook.com/");
    }
    else if (command.includes("open WhatsApp")||command.includes("WhatsApp")||command.includes("WhatsApp.com")){
        speakFunc("welcome to WhatsApp....!");
        window.open("WhatsApp://");
    }
    else if (command.includes("tell me time")||command.includes("time")){
        let time = new Date().toLocaleString(undefined,{hour:'numeric',minute:'numeric',second:'numeric'})
        speakFunc(time);
    }

    else if (command.includes("tell me date")||command.includes("date")){
        let date = new Date().toLocaleString(undefined,{day:'numeric',month:'long',year:'numeric'})
        speakFunc(date);
    }

    else if (command.includes("open Twitter")||command.includes("Twitter")||command.includes("Twitter.com")){
        speakFunc("welcome to Twitter....!");
        window.open("https://www.Twitter.com/");
    }
    else if (command.includes("i love you")||command.includes("love you")){
        speakFunc("I LOVE YOU TOO......!");
        
    }
    else{
        speakFunc(`This is, What i found on internet regarding ${command}`);
        window.open(`https://www.google.com/search?q=${command}`)
    }
}

