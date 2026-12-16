// Credits to GeeksforGeeks for much of the base code for this file
const apiURL = "http://localhost/api/";

async function getChallenges() {
    try {
        const response = await fetch(apiURL + "challenges");
        if (!response.ok) {
            throw new Error("Failed to fetch challenges");
        }
        const challenges = await response.json();
        return challenges;
    }
    catch (error) {
        console.error("Error fetching challenges:", error);
        return [];
    }
}

async function displayChallenges() {
    const challenges = await getChallenges();
    const challengeBlocksContainer = document.getElementById("challenge_blocks");
    challengeBlocksContainer.innerHTML = "";
    challenges.forEach(challenge => {
        const challengeBlock = document.createElement("div");
        challengeBlock.classList.add("block");
        challengeBlock.onclick = () => openChallenge(challenge.id);
        challengeBlock.innerHTML = `
            <h3>${challenge.name}</h3>
            <p>${challenge.description}</p>
            <div id="challenge${challenge.id}_details"></div>
        `;
        challengeBlocksContainer.appendChild(challengeBlock);
    });
}

async function openChallenge(id) {
    try {
        const response = await fetch(apiURL + `challenges/${id}`);
        if (!response.ok) {
            throw new Error("Failed to fetch challenge details");
        }
        const challenge = await response.json();
        const popup_box = document.getElementById("challenge_details");
        const popup_box_content = document.getElementById("challenge_content");
        const popup_box_close_btn = document.getElementById("challenge_close_btn");
        const overlay = document.getElementById("overlay");

        popup_box_content.style.display = "block";

        popup_box_content.innerHTML = `
            <h2>${challenge.name}</h2>
            <p>${challenge.description}</p>
            <input type="text" id="flag_input" placeholder="flag{enter_flag_here}">
            <button id="submit_flag_btn" onclick="submitFlag(${id})">Submit Flag</button>
        `;

        popup_box.style.display = "block";
        popup_box_close_btn.style.display = "block";
        overlay.style.display = "block";
    }
    catch (error) {
        console.error("Error fetching challenge details:", error);
    }
}

function closePopupWindow() {
    popup_box = document.getElementById("challenge_details");
    const popup_box_content = document.getElementById("challenge_content");
    popup_box_close_btn = document.getElementById("challenge_close_btn");
    overlay = document.getElementById("overlay");

    popup_box.innter

    popup_box.style.display = "none";
    popup_box_content.style.display = "none";
    popup_box_close_btn.style.display = "none";
    overlay.style.display = "none";
}

async function submitFlag(id) {
    const flagInput = document.getElementById("flag_input");
    const flag = flagInput.value;
    try {
        const response = await fetch(apiURL + `/submit_flag`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(
                {"id": id, "flag": flag}
            )
        });
        if (!response.ok) {
            throw new Error("Failed to submit flag");
        }
        const result = await response.json();
        if (result.success) {
            alert("Correct flag!");
        } else {
            alert("Incorrect flag. Try again.");
        }
    }
    catch (error) {
        console.error("Error submitting flag:", error);
    }
}

function openWebshell() {
    document.getElementById("webshell_max").style.display = "block";
    document.getElementById("webshell_buttons").style.display = "flex";

    document.getElementById("webshell_min").style.display = "none";
    document.getElementById("webshell_min_buttons").style.display = "none";
    document.getElementById("webshell_open_btn").style.display = "none";
}

function maximizeWebShell() {
    document.getElementById("webshell_max").style.display = "block";
    document.getElementById("webshell_buttons").style.display = "flex";

    document.getElementById("webshell_min").style.display = "none";
    document.getElementById("webshell_min_buttons").style.display = "none";
}

function minimizeWebshell() {
    document.getElementById("webshell_max").style.display = "none";
    document.getElementById("webshell_buttons").style.display = "none";

    document.getElementById("webshell_min").style.display = "block";
    document.getElementById("webshell_min_buttons").style.display = "flex";
}

function closeWebshell() {
    document.getElementById("webshell_max").style.display = "none";
    document.getElementById("webshell_buttons").style.display = "none";

    document.getElementById("webshell_min").style.display = "none";
    document.getElementById("webshell_min_buttons").style.display = "none";

    document.getElementById("webshell_open_btn").style.display = "block";
}


document.addEventListener("DOMContentLoaded", () => {
    displayChallenges();
});

// document.getElementById("webshell_open_btn")
//     .addEventListener("click", openWebshell);

// document.getElementById("webshell_min_btn")
//     .addEventListener("click", minimizeWebshell);

// document.getElementById("webshell_max_btn")
//     .addEventListener("click", openWebshell);

// document.getElementById("webshell_close_btn")
//     .addEventListener("click", closeWebshell);

// document.getElementById("webshell_min_close_btn")
//     .addEventListener("click", closeWebshell);