const starthere = document.getElementById("start-btn");
const openingScreen = document.getElementById("opening-screen");
const doorsScreen = document.getElementById("doors-screen");
starthere.addEventListener("click", function() {
    openingScreen.style.display = "none";
    console.log("adventure begins");
    doorsScreen.style.display = "block";

});
const inventory = []
let mirrorSecretFound = false; 
const doorOne = document.getElementById("door-one");
const forgottenRoom = document.getElementById("forgotten-room");
doorOne.addEventListener("click", function() {
    console.log("door one clicked");
     doorsScreen.style.display = "none";
     forgottenRoom.style.display = "block";
     console.log(forgottenRoom);
     doorSound.currentTime = 0;
     doorSound.play();
     
});
const returnbutton = document.getElementById("return-btn");
returnbutton.addEventListener("click", function() {
    forgottenRoom.style.display = "none";
    doorsScreen.style.display = "block";

})
const clockButton = document.getElementById("clock-btn");
const clockClue = document.getElementById("clock-clue");
clockButton.addEventListener("click", function() {
    clockClue.textContent = "The clock stopped at 3:17. Scratched beneath its face are the words: 'Time remembers what people forget.'"

});
const drawerCode = document.getElementById("drawer-code");
const unlockButton = document.getElementById("unlock-btn");
const drawerMessage = document.getElementById("drawer-message");
const inventoryList = document.getElementById("inventory-list");
unlockButton.addEventListener("click", function() {
    if (drawerCode.value === "317") {
        drawerMessage.textContent = "The drawer slowly opens";
        if (!inventory.includes("Brass Key")) {
            inventory.push("Brass Key");

            const keyItem = document.createElement("li");
            keyItem.textContent = "Brass Key";
            inventoryList.appendChild(keyItem);
            console.log(inventory);
        }
        


    } else {
        drawerMessage.textContent = "The lock refuses to move, somewhere a clock ticks...";
    }

});
const inventoryButton = document.getElementById("inventory-btn");
const inventoryPanal = document.getElementById("inventory-panel");
inventoryButton.addEventListener("click", function() {
    inventoryPanal.style.display = "block";

});






const doorTwo = document.getElementById("door-two");
const whisperingRoom = document.getElementById("whispering-room");
doorTwo.addEventListener("click", function() {
    console.log("door two clicked ");
    doorsScreen.style.display = "none";
    whisperingRoom.style.display = "block";
    console.log("whisperingRoom");
    doorSound.currentTime  = 0;
    doorSound.play();

})
const whisperReturn = document.getElementById("whisper-return");
whisperReturn.addEventListener("click", function() {
    whisperingRoom.style.display = "none";
    doorsScreen.style.display = "block";
});

const mirrorThree = document.getElementById("mirror-three");
const mirrorMessage = document.getElementById("mirror-message");
mirrorThree.addEventListener("click", function() {
    mirrorMessage.textContent = "The third mirror shimmers. the whispers fall silent you have found the truth";
    mirrorOne.style.display = "none";
    mirrorTwo.style.display = "none";
    mirrorKeyhole.style.display = "block";
});
const mirrorKeyhole  = document.getElementById("mirror-keyhole");
const mirrorSecret = document.getElementById("mirror-secret");
mirrorKeyhole.addEventListener("click", function() {
    if (inventory.includes("Brass Key")) {
        mirrorSecret.textContent = "The brass key turns. Behind the mirror, a hidden inscription appears: 'The final door remembers every choice.";
        mirrorSecretFound = true;

       
    } else {
        mirrorSecret.textContent = "The keyhole is cold, something is missing";
    }
        

});
const mirrorOne = document.getElementById("mirror-one");
mirrorOne.addEventListener("click", function() {
    mirrorMessage.textContent = "The reflection cracks. A voice whispers: 'You have trusted a lie.";
    mirrorKeyhole.style.display = "none"


});
const mirrorTwo = document.getElementById("mirror-two");
mirrorTwo.addEventListener("click", function() {
    mirrorTwo.textContent = "The mirror darkens. Something behind the glass begins to move...";
    mirrorKeyhole.style.display = "none";

});



const doorThree = document.getElementById("door-three");
const forbiddenRoom = document.getElementById("forbidden-room");
console.log("Room:", forbiddenRoom);
const forbiddenMessage = document.getElementById("forbidden-message");
console.log("Message:", forbiddenMessage);
console.log(forbiddenMessage);
doorThree.addEventListener("click", function() {
    doorsScreen.style.display = "none";
    forbiddenRoom.style.display = "block";
    if (mirrorSecretFound === true) {
        forbiddenMessage.textContent = "The chamber recognizes you. Somewhere behind the walls, a forgotten mechanism awakens.";
    

    } else {

        forbiddenMessage.textContent = "The chamber remains silent. You sense that something important is missing";

    
    }
    doorOne.currentTime = 0;
    doorSound.play();
});

const forbiddenReturn = document.getElementById("forbidden-return");
console.log("Return:", forbiddenReturn);
forbiddenReturn.addEventListener("click", function() {
    forbiddenRoom.style.display = "none";
    doorsScreen.style.display = "block";
});
const leaveButton = document.getElementById("leave-btn");
const chairButton  = document.getElementById("chair-btn");
const endignScreen = document.getElementById("ending-screen");
const endingTitle = document.getElementById("ending-title");
const endingText = document.getElementById("ending-text");
leaveButton.addEventListener("click", function() {
    forbiddenRoom.style.display = "none";
    endignScreen.style.display = "block";
    endingTitle.textContent = "FREEDOM";
    endingText.textContent = "You step into the darkness beyond the chamber. For the first time, the whispers fall silent. You are free, but some questions will remain unanswered";

});

chairButton.addEventListener("click", function() {
    forbiddenRoom.style.display = "none";
    endignScreen.style.display = "block";
    if (mirrorSecretFound === true) {
        endingTitle.textContent = "THE TRUTH";
        endingText.textContent = "The chair recognizes you. Memories flood the chamber. The three doors were never separate places. They were fragments of a forgotten past. At last, you remember.";

    } else {
        endingTitle.textContent = "THE FORGOTTEN";
        endingText.textContent = "The light flickers out. The chamber grows silent. Somewhere beyond the walls, three doors appear once more. The cycle begins again.";

    }
});
const restartButton = document.getElementById("restart-btn");
restartButton.addEventListener("click", function() {
    location.reload();
});

const doorSound = document.getElementById("door-sound");










































