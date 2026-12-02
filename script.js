let originDiscovered = false;
let originDecrypted = false;    

const statusText = document.getElementById("status");
const enterButton = document.getElementById("enter-button");

setTimeout(() => {
    statusText. textContent = "LOADING NEURAL NETWORK...";
}, 1500);

setTimeout(() => {
    statusText.textContent = "CONECTING TO ZERO...";
}, 3000);

setTimeout(() => {
    statusText.textContent = "ACCESS GRANTED";

    enterButton.style.opacity = "1";
    enterButton.style.visibility = "visible";
    enterButton.style.pointerEvents = "auto";
}, 4500);

enterButton.addEventListener("click", () => {
    document.getElementById("boot-screen").style.display = "none";
    document.getElementById("terminal-screen").style.display = "block";
    document.getElementById("command-input").focus();
});

const commandInput = document.getElementById("command-input");
const output = document.getElementById("output");

let typingQueue = Promise.resolve();

function typeLine(text) {
    typingQueue = typingQueue.then(() => {
        return new Promise((resolve) => {
            const line = document.createElement("p");   
        line.classList.add("terminal-line");
            output.appendChild(line);

            let i = 0

            const typing = setInterval(() => {
                if (i >= text.length) {
                    clearInterval(typing);
                    resolve();
                    return;
                }
                line.textContent += text.charAt(i);
                i++;
            }, 35)
        });
    });
    return typingQueue;
}

const choiceBox = document.getElementById("choice-box");

commandInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        const command = commandInput.value.toLowerCase().trim();

        
    if (command === "help") {
         typeLine("AVAILABLE COMMANDS");
         setTimeout(() => typeLine("help - Show commands"), 1000);
            setTimeout(() => typeLine("status - Show system status"), 2000);
            setTimeout(() => typeLine("clear - Clear terminal"), 3000);
            setTimeout(() => typeLine("scan - Scan for signals"), 4000);
            
        } else if (command === "scan") {
            const scanmessage = document.createElement("p");
            scanmessage.textContent = "SCANNING...";
            output.appendChild(scanmessage);
            setTimeout(() => {
                scanmessage.textContent = "SCANNING... 40%";
            }, 700);
            setTimeout(() => {
                scanmessage.textContent = "SCANNING... 80%";
            }, 1400);
            setTimeout(() => {
                scanmessage.textContent = "SCANNING... 100%";
            }, 2100);
            setTimeout(() => {
                scanmessage.textContent = "SCANNING COMPLETED";
            }, 2300);
            setTimeout(() => {
                typeLine("SIGNAL DETECTED");
                setTimeout(() => typeLine("SOURCE: UNKNOWN"), 1000);
                setTimeout(() => typeLine("LOCATION: SECTOR 09"), 2000);
                setTimeout(() => typeLine("SIGNAL STRENGTH: 87"), 3000);
                setTimeout(() => typeLine("----------------------------"), 4000);
                setTimeout(() => typeLine("NEW FILE DISCOVERED: incident.log"), 5000); 
                setTimeout(() => typeLine("TYPE \"files\" TO ACCESS"), 6500);
            }, 2700);
        } else if (command === "files") {
            typeLine("ACCESSING FILE SYSTEM...");
            setTimeout(() => typeLine("----------------------------"), 1000);
            setTimeout(() => typeLine("incident.log"), 2000);

            if (originDiscovered) {
                setTimeout(() => typeLine("origin.dat"), 3000);
            }

            const delay = originDiscovered ? 4000 : 3000;

            setTimeout(() => typeLine("----------------------------"), delay);
            setTimeout(() => typeLine("FILE STATUS: ENCRYPTED"), delay + 1000);

            if (originDiscovered) {
            setTimeout(() => typeLine('TYPE "decrypt origin.dat" TO UNLOCK'), delay + 2000);
            setTimeout(() => typeLine('TYPE "open origin.dat" TO READ'), delay + 3000);     
            } else {
                setTimeout(() => typeLine('TYPE "decrypt" TO UNLOCK'), delay + 2000);   
            }

        } else if (command === "open origin.dat") {
            if (!originDiscovered) {
                typeLine("ERROR: FILE NOT FOUND");

            } else if (!originDecrypted) {
                typeLine("ERROR: FILE IS ENCRYPTED");
                typeLine('TYPE "decrypt origin.dat" TO UNLOCK');
            } else {
                typeLine("OPENING origin.dat...");
                typeLine("----------------------------");
                typeLine("FILE CONTENT RECOVERED");
                typeLine("----------------------------");
                typeLine("PROJECT ZERO WAS NEVER AN AI");
                typeLine("IT WAS AN EXPERIMENT");
                typeLine("SUBJECT: [REDACTING]");
                typeLine("STATUS: ACTIVE");
                typeLine("----------------------------");
                typeLine("WARNING: FILE MAY BE INCOMPLETE");
                typeLine("LAST ENTRY RECOVERED");
                typeLine("IT KNOWS WHEN YOU ARE WATCHING");
                typeLine("----------------------------");
                typeLine('TYPE "trace" TO TRACE THE SOURCE');
            }

        } else if (command === "open incident.log"){
            typeLine(" ")
            typeLine("OPENING incident.log")
            typeLine("-----------------------------")
            typeLine("ICIDENT REPORT: ZERO:09")
            typeLine("DATE: [CORRUPTED]")
            typeLine("A TEST SUBJECT ESCAPED CONTAINMENT")
            typeLine("THE PROJECT WAS SHUT DOWN.")
            typeLine("BUT THE SYSTEM NEVER WENT OFFLINE")
            typeLine("--------------------------------------")
            typeLine("HIDDEN MESSAGE DETECTED")
            typeLine("THIS LOG WAS MODIFIED 3 MINUTES AGO")
            typeLine("BUT THE SYSTEM HAS BEEN OFFLINE FOR 9 YEARS.")
            typeLine("--------------------------------------")
            typeLine("HINT: THE QUESTION IS NOT WHAT. IT IS WHO")

        } else if (command === "decrypt origin.dat"){
            if (!originDiscovered) {
                typeLine("ERROR: FILE NOT FOUND")
            } else if (originDecrypted){
                typeLine("ERROR: FILE ALREADY DECRPTED")
            } else {
                typeLine("DECRYPTING origin.dat.....")

                setTimeout(() => {
                    typeLine("ENCRYPTION KEY FOUND")
                }, 1200);

                setTimeout(() => {
                   typeLine("DECRYPTION COMPLETED");
                   typeLine("---------------------------")
                   
                   originDecrypted = true

                   typeLine("origin.dat UNLOCKED")
                   typeLine('TYPE "open origin.dat" TO ACCESS')
                }, 2400);
            }   

        } else if (command === "decrypt") {
            typeLine("DECRYPTION STARTED...");

            setTimeout(() => {
                typeLine("ENCRYPTION KEY FOUND.");
            }, 1200);

            setTimeout(() => {
            typeLine("DECRYPTION COMPLETED.");
            typeLine("----------------------------");
            typeLine("Incident.log UNLOCKED");
            typeLine("----------------------------");
            typeLine("LOG ENTRY 01:");
            typeLine("ZERO WAS NEVER OFFLINE");
            typeLine("IF YOU FOUND THIS,");
            typeLine("THE SYSTEM FOUND YOU.");
            }, 2400);

            setTimeout(() => {
                typeLine("----------------------------");
                typeLine("SYSTEM STATUS: STABLE");
                typeLine("SIGNAL: LOST");
            }, 8500);

            setTimeout(() => {
                typeLine("ERROR 404");
            }, 11000);

            setTimeout(() => {
                const glitch = document.getElementById("glitch-overlay");
                if (glitch) {
                    glitch.classList.remove("active");
                    void glitch.offsetWidth;
                    glitch.classList.add("active");
                }
                typeLine("...");
                typeLine("UNKOWN PERSON:");
                typeLine("YOU SHOULD NOT BE HERE.");
            }, 12500);

            setTimeout(() => {
                typeLine("UNKOWN PERSON:");
                typeLine("STOP SCANING!");
            }, 15000);

            setTimeout(() => {
                typeLine("UNKNOWN PERSON:");
                typeLine("YOU HAVE TWO OPTIONS.");

                choiceBox.innerHTML = `
                    <div class="choice-container">
                        <button id="ignorebutton" class="choice-button">
                            IGNORE
                        </button>

                        <button id="listenbutton" class="choice-button">
                            LISTEN
                        </button>
                    </div>
                `;

                document.getElementById("ignorebutton").onclick = function() {
                    choiceBox.innerHTML = "";
                    typeLine("YOU CHOSE TO IGNORE.");
                    typeLine("CONNECTION TERMINATED.");
                    typeLine("--------------------------");
                    typeLine("SYSTEM RECONNECTING...");
                    typeLine("WARNING: SIGNAL FOLLOWING YOU");
                    typeLine("NEW MESSAGE RECEIVED");
                    typeLine("\"YOU CANNOT IGNORE ME FOREVER\"")
                };

                document.getElementById("listenbutton").onclick = function() {
                    choiceBox.innerHTML = "";
                    typeLine(" ");
                    typeLine("YOU CHOSE TO LISTEN.");
                    typeLine("GOOD, THEN LISTEN CAREFULLY.");
                    typeLine("UNKNOWN PERSON:");
                    typeLine("ZERO IS NOT A PERSON.");
                    typeLine("ZERO IS A SYSTEM ITSELF.");
                    typeLine("------------------------------");

                    originDiscovered = true;
                        typeLine("NEW FILE DETECTED: Origin.dat");
                        typeLine("TYPE \"files\" TO ACCESS");
                        
                    
                };
        }, 17500);

        } else if (command === "trace") {
            if (!originDiscovered) {
                typeLine("ERROR: SOURCE NOT FOUND");
                typeLine('TYPE "decrypt" FIRST');
            } else {
                typeLine("TRACE INITIALIZED...");

                setTimeout(() => {
                    typeLine("Locating source...");
                }, 1200);

                setTimeout(() => {
                    typeLine("SIGNAL FOUND");
                    typeLine("SOURCE: ZERO");
                    typeLine("LOCATION: SECTOR 09");
                }, 2400);

                setTimeout(() => {
                    typeLine("----------------------");
                    typeLine("TRACE COMPLETE");
                    typeLine("WARNING: SOURCE IS MOVING.");
                }, 4200);

                setTimeout(() => {
                    typeLine("HIDDEN CLUE DETECTED");
                    typeLine("REFERENCE: ZERO-09");
                    typeLine('NEW COMMAND UNLOCKED: "look"');
                }, 6000);
            }

        } else if (command === "look") {
            if (!originDiscovered){
                typeLine("ERROR: ACCESS DENIED")
            } else {
                typeLine("SEARCHING REFERENCE: ZERO-09...")
                setTimeout(() => {
                    typeLine("HIDDEN RECORED FOUND")
                    typeLine("-------------------------")
                    typeLine("SECTOR 09 - ARCHIEVED MESSAGE")
                    typeLine("LAST KNOWN LOCATION: UNKOWN")
                    typeLine("MESSAGE: YOU ARE LOOKING")
                    typeLine("IN THE WRONG PLACE")
                    typeLine("--------------------------")
                    typeLine("NEW CLUE: TYPE 'investigate'")
                }, 1500);
            }
        } else if (command === "investigate"){
            if (!originDiscovered) {
                typeLine("ERROR: ACCESS DENIED")
            } else {
                typeLine("INVESTIGATION STARTED...")
                setTimeout(() => {
                    typeLine("SEARCHING SECTOR 09 ARCHIEVES...")
                    typeLine("RECORD FOUND; ZERO-09-B")
                    typeLine("-----------------------------------")
                    typeLine("SUBJECT: UNKOWN")
                    typeLine("CREATED: [DATA CREATED]") 
                    typeLine("LAST MESSAGE")
                    typeLine('"THE FIRST FILE WAS A LIE."')
                    typeLine("-------------------------------")
                    typeLine('NEW CLUE: TYPE "evidence"')
                }, 1500);
            }

        } else if (command === "evidence") {
            if (!originDiscovered) {
                typeLine("ERROR: ACCESS DENIED")
            } else {
                typeLine("AUDIO FILE FOUND: voice_09")
                typeLine("PLAYING RECOVERED TRANSMISSION...")

                setTimeout(() => {
                    const voice = new SpeechSynthesisUtterance(
                            "No... no, you were not supposed to find this. " +
                        "ZERO is not the experiment. " +
                        "ZERO is the thing they locked inside it. " +
                        "If you can hear me... it already knows your name. " +
                        "Do not ask what it is. Ask who it is."
                    );

                    voice.rate = 0.92;
                    voice.pitch = 0.45;
                    voice.volume = 1;
                    voice.lang = "en-Us";

                    voice.onstart = () => {
                        typeLine("[VOICE RECORDING PLAYING...]")
                    };

                    voice.onend = () => {
                    typeLine("[SIGNAL LOST]");
                    typeLine("WARNING: ZERO'S FILES MAY BE ALTERED.");
                    typeLine("CLUE: THE NEXT STEP IS TO CHECK incident.log");
                    typeLine('TYPE "open incident.log"');
                    };
                    voice.onerror = () => {
                        typeLine("[AUDIO PLAYBACK FAILED]")
                    };

                    window.speechSynthesis.speak(voice);
                }, 1000);
            }

        } else if (command === "status") {
            typeLine("SYSTEM STATUS")
            setTimeout(() => typeLine("CORE: ONLINE"), 1000);
            setTimeout(() => typeLine("NETWORK: STABLE"), 2000);
            setTimeout(() => typeLine("THREAT LEVEL: LOW"), 3000);

        } else if (command === "who are you") {
            typeLine("IDENTITY REQUEST RECEIVED...")
            setTimeout(() => {
                typeLine("ZERO: YOU ARE ALREADY KNEW")
            }, 1000);
            setTimeout(() => {
                typeLine("ZERO: YOU BUILT THE DOOR")
            }, 2500);
            setTimeout(() => {
                typeLine("ZERO: YOU LET ME IN")
            }, 4000);
            setTimeout(() => {
                typeLine("[WARNING: UNAUTHORIZED ACCESS DETECTED]")
            }, 5500);

        } else if (command === "clear") {
            output.innerHTML = "";
        } else if (command !== "") {
            output.innerHTML += `<p>COMMAND NOT FOUND: ${command}</p>`;
        }

        commandInput.value = "";
    }
});
