
import { db } from "./firebase.js";

import {
    doc,
    getDoc
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

console.log("AR.JS FILE LOADED SUCCESSFULLY!");

// =====================================
// 1. GET FIREBASE DOCUMENT ID
// =====================================

const urlParams = new URLSearchParams(window.location.search);
const cardId = urlParams.get("id");

console.log("Card ID detected:", cardId);

// =====================================
// 2. LOAD CARD DETAILS FROM FIREBASE
// =====================================

async function loadCard() {

    console.log("Loading SmartCard...");

    const status = document.getElementById("status");

    try {

        status.innerText = "Fetching your SmartCard...";

        if (!cardId) {
            throw new Error("No business card ID found in this link.");
        }

        const cardRef = doc(db, "cards", cardId);
        const cardSnap = await getDoc(cardRef);

        console.log("Firebase document retrieved:", cardSnap.exists());

        if (!cardSnap.exists()) {
            throw new Error("Business card not found.");
        }

        const card = cardSnap.data();

        console.log("Card details loaded:", card);

        if (!card.targetUrl) {
            throw new Error("AR target URL is missing.");
        }

        status.innerText = "Preparing AR experience...";

        createARScene(card);

    } catch (error) {

        console.error("Card loading error:", error);

        status.innerText = "Error: " + error.message;
    }
}

// =====================================
// 3. CREATE AR SCENE
// =====================================

function createARScene(card) {

    console.log("Creating AR scene...");

    const scene = document.createElement("a-scene");

    // Load the individual user's AR target

    scene.setAttribute(
        "mindar-image",
        `imageTargetSrc: ${card.targetUrl}; autoStart: true;`
    );

    scene.setAttribute("color-space", "sRGB");

    scene.setAttribute(
        "renderer",
        "colorManagement: true"
    );

    scene.setAttribute(
        "vr-mode-ui",
        "enabled: false"
    );

    scene.setAttribute(
        "device-orientation-permission-ui",
        "enabled: false"
    );

    // Camera

    const camera = document.createElement("a-camera");

    camera.setAttribute("position", "0 0 0");

    camera.setAttribute(
        "look-controls",
        "enabled: false"
    );

    scene.appendChild(camera);

    // AR target entity

    const target = document.createElement("a-entity");

    target.setAttribute(
        "mindar-image-target",
        "targetIndex: 0"
    );
    target.addEventListener("targetFound", () => {
    console.log("TARGET FOUND!");
});

target.addEventListener("targetLost", () => {
    console.log("TARGET LOST!");
});

    // Background plane

    const plane = document.createElement("a-plane");

    plane.setAttribute("position", "0 0 0");
    plane.setAttribute("width", "1.1");
    plane.setAttribute("height", "0.7");
    plane.setAttribute("color", "#142d4e");

    plane.setAttribute(
        "material",
        "opacity: 0.95; transparent: true"
    );

    target.appendChild(plane);

    // Card details

    const details = [
        card.name || "",
        card.role || "",
        card.college || "",
        card.email || "",
        card.phone || "",
        "Skills: " + (card.skills || "")
    ].join("\n");

    const text = document.createElement("a-text");

    text.setAttribute("value", details);
    text.setAttribute("position", "-0.48 0.10 0.02");
    text.setAttribute("color", "#ffffff");
    text.setAttribute("width", "1.1");
    text.setAttribute("align", "left");
    text.setAttribute("wrap-count", "22");
    text.setAttribute("scale", "0.8 0.8 0.8");

    target.appendChild(text);

    scene.appendChild(target);

    // =====================================
    // 4. AR DETECTION EVENTS
    // =====================================

    target.addEventListener("targetFound", () => {

        console.log("SUCCESS: Business card detected!");

        document.getElementById("status").innerText =
            "Business card detected!";

    });

    target.addEventListener("targetLost", () => {

        console.log("Business card lost.");

        document.getElementById("status").innerText =
            "Point your camera at the business card!";

    });

    scene.addEventListener("arReady", () => {

        console.log("AR CAMERA READY!");

        document.getElementById("status").innerText =
            "Point your camera at the business card!";

    });

    scene.addEventListener("arError", (event) => {

        console.error("AR ERROR:", event);

        document.getElementById("status").innerText =
            "Unable to start AR camera. Check camera permission.";

    });

    // Add scene to webpage
     const targetEntity = scene.querySelector(
    "[mindar-image-target]"
);

targetEntity.addEventListener("targetFound", () => {
    console.log("SUCCESS: Business card detected!");
});

targetEntity.addEventListener("targetLost", () => {
    console.log("Business card lost!");
});
    document.getElementById("arContainer").appendChild(scene);

    console.log("AR scene created successfully!");

}

// =====================================
// 5. START APPLICATION
// =====================================

loadCard();
