import { 
    HandLandmarker,
    FilesetResolver,
    DrawingUtils

 } from"https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.0";

import { rozpoznajGest } from "./gestures.js";

let ostatniGest = null;

export function pobierzOstatniGest(){
	return ostatniGest;
    }

const blokKamery = document.getElementById('kamera');
const vision = await FilesetResolver.forVisionTasks(
    "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.0/wasm"
);
const handLandmarker = await HandLandmarker.createFromOptions(vision, {
    baseOptions:{
        modelAssetPath: "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task",
        delegate: "GPU" //Jeśli błąd to tu CPU, jeśli też nie działa to trzeba to coś trzecie xD
    },

    runningMode: "VIDEO",

    numHands: 1
});

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const drawingUtils = new DrawingUtils(ctx);

function Strumyk(stream)
{
    blokKamery.srcObject = stream;
}

function ObslugaBledow(error){
    console.error("Błąd ty pusty parapecie: ", error);
}

navigator.mediaDevices.getUserMedia({video: true, audio: false})
.then(Strumyk)
.catch(ObslugaBledow);


 function petla(){
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.shadowColor = "#00f5d4";
    ctx.shadowBlur = 12;
    const wynik = handLandmarker.detectForVideo(blokKamery, performance.now());

    if (wynik.landmarks.length > 0){
        for (const landmarks of wynik.landmarks)
        {
            ctx.save();
            ctx.shadowColor = "rgba(56, 189, 248, 0.55)";
            ctx.shadowBlur = 8;

            const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
            grad.addColorStop(0, "rgba(125, 211, 252, 0.85)");
            grad.addColorStop(1, "rgba(167, 139, 250, 0.85)");

            drawingUtils.drawConnectors(
                landmarks,
                HandLandmarker.HAND_CONNECTIONS,
                {
                    color: grad,
                    lineWidth: 2
                }
            );

            ctx.shadowBlur = 0;
            drawingUtils.drawLandmarks(landmarks, {
                color: "rgba(15, 23, 42, 0.9)",
                fillColor: "#f8fafc",
                lineWidth: 1.25,
                radius: 2.6
            });
            ctx.restore();
        }
        const gest = rozpoznajGest(wynik.landmarks[0]);

        if (gest) {
            ostatniGest = gest;
            console.log("Rozpoznany gest:", ostatniGest);
        }

        const etykieta = ostatniGest ?? "pokaż gest!";
        ctx.font = "bold 48px Arial";
        ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
        ctx.fillText(etykieta, 20, 60);
    }
 
    ctx.restore();
    requestAnimationFrame(petla);
}

blokKamery.addEventListener("loadeddata", petla);
