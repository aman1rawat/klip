const fetchButton = document.getElementById("fetch-button");
const sendButton = document.getElementById("send-button");
const copyButton = document.getElementById("copy-button");
const codeBox = document.getElementById("code-box");
const timeLimit = document.getElementById("time-limit");
const textBox = document.getElementById("text-box");
const oneTimeCheckbox = document.getElementById("one-time-checkbox");


fetchButton.addEventListener("click", fetch_text);
sendButton.addEventListener("click", send_text);
copyButton.addEventListener("click", copy_text);


async function fetch_text(){
    if(codeBox.value === ""){
        codeBox.placeholder = "Enter the code!"
        codeBox.style.width = "146px";
        codeBox.style.border = "2px solid red";

        setTimeout(()=>{
            codeBox.placeholder = "Enter the code"
            codeBox.style.width = "150px";
            codeBox.style.border = "none";
        }, 1000);
        return;
    }

    const response = await fetch(`/klip/${codeBox.value}`, {method : "GET"});
    const fetched_data = await response.text();

    textBox.value = fetched_data;
}

async function send_text(){
    if(textBox.value === ""){
        alert("No Text to Send!");
        return;
    }

    const body = {
        text : textBox.value,
        oneTimeCheck : oneTimeCheckbox.checked,
        time : timeLimit.value
    };

    const response = await fetch("/klip", {
        method : "POST",
        headers : {"Content-Type" : "application/json"},
        body : JSON.stringify(body)
    });

    const code = await response.text();

    alert(`Text Sent! Use code ${code} to access the text`);

    sendButton.style.color = "green"
    sendButton.innerHTML = "SENT!"

    setTimeout(()=>{
          sendButton.style.color = "black"
          sendButton.innerHTML = "SEND"
    },1000);
}

function copy_text(){
    if(textBox.value === ""){
        alert("No Text to Copy!");
        return;
    }

    navigator.clipboard.writeText(textBox.value).then(()=>{
        copyButton.style.color = "green"
        copyButton.style.width = "90px";
        copyButton.innerHTML = "COPIED!"

        setTimeout(()=>{
              copyButton.style.color = "black"
              copyButton.style.width = "80px";
              copyButton.innerHTML = "COPY"
        },1000);
    });
}
