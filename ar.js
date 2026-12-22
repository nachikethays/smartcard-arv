
import { db } from "./firebase.js";

import {
    doc,
    getDoc
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

console.log("AR.JS FILE LOADED SUCCESSFULLY!");


// STEP 1: Get Firebase document ID

const urlParams = new URLSearchParams(window.location.search);

const cardId = urlParams.get("id");

console.log("Card ID detected:", cardId);


// STEP 2: Load card details from Firebase

async function loadCard() {

    console.log("loadCard function started");

    try {

        document.getElementById("status").innerText =
            "Fetching your SmartCard...";

        const cardRef = doc(db, "cards", cardId);

        const cardSnap = await getDoc(cardRef);

        console.log(
            "Firebase document retrieved:",
            cardSnap.exists()
        );

        if (!cardSnap.exists()) {

            document.getElementById("status").innerText =
                "Business card not found.";

            return;
        }

        const card = cardSnap.data();

        console.log("Card details loaded:", card);

        if (!card.targetUrl) {
            throw new Error("AR target URL is missing.");
        }

        document.getElementById("status").innerText =
            "SmartCard loaded: " + card.name;

        createARScene(card);

    } catch (error) {

        console.error("Firebase loading error:", error);

        document.getElementById("status").innerText =
            "Could not load the business card: " + error.message;
    }
}


// STEP 3: Create the AR scene

function createARScene(card) {

    console.log("Creating AR scene...");

    const scene = document.createElement("a-scene");

    scene.setAttribute(
        "mindar-image",
        `imageTargetSrc: ${card.targetUrl};`
    );

    scene.setAttribute("color-space", "sRGB");

    scene.setAttribute(
        "renderer",
        "colorManagement: true"
    );

    scene.setAttribute("vr-mode-ui", "enabled: false");

    scene.setAttribute(
        "device-orientation-permission-ui",
        "enabled: false"
    );

    scene.innerHTML = `
        <a-camera
            position="0 0 0"
            look-controls="enabled: false">
        </a-camera>

        <a-entity mindar-image-target="targetIndex: 0">

            <a-plane
                position="0 0 0"
                width="1.1"
                height="0.7"
                color="#142d4e"
                material="opacity: 0.95; transparent: true">
            </a-plane>

            <a-text
                value="${card.name}
${card.role}
${card.college}
${card.email}
${card.phone}
Skills: ${card.skills}"
                position="-0.48 0.10 0.02"
                color="#ffffff"
                width="1.1"
                align="left"
                wrap-count="22"
                scale="0.8 0.8 0.8">
            </a-text>

        </a-entity>
    `;

    document.getElementById("arContainer").appendChild(scene);

    document.getElementById("status").innerText =
        "Point your camera at the business card!";

    console.log("AR scene created successfully!");
}


// STEP 4: Start loading

if (cardId) {

    console.log("Calling loadCard now!");

    loadCard();

} else {

    document.getElementById("status").innerText =
        "No business card ID found in this link.";

    console.log("No card ID found!");
}

