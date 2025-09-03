const fetchButton = document.getElementById("fetch-button");
const sendButton = document.getElementById("send-button");
const copyButton = document.getElementById("copy-button");
const generateURLButton = document.getElementById("generate-url-button");

const codeBox = document.getElementById("code-box");
const timeLimit = document.getElementById("time-limit-list");
const sendTextBox = document.getElementById("send-text-box");
const fetchTextBox = document.getElementById("fetch-text-box");
const oneTimeCheckbox = document.getElementById("one-time-checkbox");

const original_font_color = "#D3D3D3";
const red = "#FF000D";

fetchButton.addEventListener("click", fetch_text);
sendButton.addEventListener("click", send_text);
copyButton.addEventListener("click", copy_text);
generateURLButton.addEventListener("click", generate_url);

window.onload = check_url;

async function check_url(){
    const parameters = new URLSearchParams(window.location.search);

    if(parameters.has("code")){
        const code = parameters.get("code");
        const response = await fetch(`/klip/${code}`, {method : "GET"});
        const fetched_data = await response.text();
 
        if(fetched_data === ""){
            fetchTextBox.value = "Invalid Link!";
            return;
        }

        fetchTextBox.value = fetched_data;
    }
}

async function generate_url(){
    if(sendTextBox.value === ""){
        sendTextBox.style.color = red;
        sendTextBox.placeholder = "No text to send!";
        setTimeout(()=>{
            sendTextBox.style.color = original_font_color;
            sendTextBox.placeholder = "Enter you text...";
        },1000);
        return;
    }

    const url = window.location.origin;

    const body = {
        text : sendTextBox.value,
        oneTimeCheck : oneTimeCheckbox.checked,
        time : timeLimit.value
    };

    const response = await fetch("/klip", {
        method : "POST",
        headers : {"Content-Type" : "application/json"},
        body : JSON.stringify(body)
    });

    const returned_code = await response.text();

    const link = url+"?code="+returned_code;

    sendTextBox.value = `Text Sent! Use the link: ${link} to access the text`;
    sendTextBox.value += `\nYou can also use the code: ${returned_code}`;

    generateURLButton.style.color = "green"
    generateURLButton.innerHTML = "LINK GENERATED!"

    setTimeout(()=>{
          generateURLButton.style.color = "black"
          generateURLButton.innerHTML = "GENERATE LINK"
    },1000);
}

async function fetch_text(){
    if(codeBox.value === ""){
        const prompt = document.getElementById("fetch-code");

        prompt.style.color = red;

        setTimeout(()=>{
            prompt.style.color = original_font_color;
        }, 1000);
        return;
    }

    const response = await fetch(`/klip/${codeBox.value}`, {method : "GET"});

    const fetched_data = await response.text();
    if(fetched_data === ""){
        fetchTextBox.value = "Invalid Code!";
        return;
    }

    fetchTextBox.value = fetched_data;
}

async function send_text(){
    if(sendTextBox.value === ""){
        sendTextBox.style.color = red;
        sendTextBox.placeholder = "No text to send!";
        setTimeout(()=>{
            sendTextBox.style.color = original_font_color;
            sendTextBox.placeholder = "Enter you text...";
        },1000);
        return;
    }

    const body = {
        text : sendTextBox.value,
        oneTimeCheck : oneTimeCheckbox.checked,
        time : timeLimit.value
    };

    const response = await fetch("/klip", {
        method : "POST",
        headers : {"Content-Type" : "application/json"},
        body : JSON.stringify(body)
    });

    const returned_code = await response.text();

    sendTextBox.value = `Text Sent! Use code ${returned_code} to access the text`;

    sendButton.style.color = "green"
    sendButton.innerHTML = "SENT!"

    setTimeout(()=>{
          sendButton.style.color = "black"
          sendButton.innerHTML = "SEND"
    },1000);
}

function copy_text(){
    if(fetchTextBox.value === ""){
        fetchTextBox.placeholder = "No text to copy!"
        fetchTextBox.style.color = red;

        setTimeout(()=>{
            fetchTextBox.style.color = original_font_color;
            fetchTextBox.placeholder = "(The fetched klip will be displayed here)";
        },1000);
        return;
    }

    navigator.clipboard.writeText(fetchTextBox.value).then(()=>{
        copyButton.style.border = "4px solid green";
        setTimeout(()=>{
            copyButton.style.border = "none";
        },1000);
    });
}
