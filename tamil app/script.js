// SMART SEARCH

function loadWebsite(){

    let input =
    document.getElementById("urlBox")
    .value.trim();

    // COMMON WEBSITES

    let websites = {

        youtube:
        "https://youtube.com",

        google:
        "https://google.com",

        github:
        "https://github.com",

        instagram:
        "https://instagram.com",

        facebook:
        "https://facebook.com",

        chatgpt:
        "https://chat.openai.com"

    };

    let lowerInput =
    input.toLowerCase();

    // OPEN SAVED WEBSITES

    if(websites[lowerInput]){

        window.location.href =
        websites[lowerInput];
    }

    // DIRECT WEBSITE

    else if(

        input.includes(".com") ||

        input.includes(".in") ||

        input.includes(".org") ||

        input.startsWith("http")

    ){

        if(!input.startsWith("http")){

            input =
            "https://" + input;
        }

        window.location.href =
        input;
    }

    // GOOGLE SEARCH

    else{

        let searchUrl =

        "https://www.google.com/search?q="

        + encodeURIComponent(input);

        window.location.href =
        searchUrl;
    }
}

// BACK BUTTON

function goBack(){

    history.back();
}

// FORWARD BUTTON

function goForward(){

    history.forward();
}

// REFRESH

function refreshPage(){

    location.reload();
}

// HOME BUTTON

function goHome(){

    location.href =
    "index.html";
}

// SERVICE WORKER

if("serviceWorker" in navigator){

    navigator.serviceWorker
    .register("sw.js")

    .then(() => {

        console.log(
        "Service Worker Registered");

    });
}