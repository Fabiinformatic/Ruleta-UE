const COUNTRY_DATA = {
    "Alemania": { flag:"🇩🇪", capital:"Berlín", population:"≈ 84,7 millones", landmark:"Puerta de Brandeburgo", fact:"La autopista alemana es famosa por sus tramos sin límite de velocidad." },
    "Austria": { flag:"🇦🇹", capital:"Viena", population:"≈ 9,2 millones", landmark:"Palacio de Schönbrunn", fact:"Viena fue la ciudad de Mozart, Beethoven y otros grandes compositores." },
    "Bélgica": { flag:"🇧🇪", capital:"Bruselas", population:"≈ 11,8 millones", landmark:"Atomium", fact:"Bélgica tiene tres lenguas oficiales: neerlandés, francés y alemán." },
    "Bulgaria": { flag:"🇧🇬", capital:"Sofía", population:"≈ 6,4 millones", landmark:"Monasterio de Rila", fact:"El alfabeto cirílico nació en la región cultural de Bulgaria." },
    "Croacia": { flag:"🇭🇷", capital:"Zagreb", population:"≈ 3,9 millones", landmark:"Casco histórico de Dubrovnik", fact:"La palabra ‘corbata’ está relacionada con los soldados croatas." },
    "Chipre": { flag:"🇨🇾", capital:"Nicosia", population:"≈ 1,0 millones", landmark:"Roca de Afrodita", fact:"Chipre es una de las islas más soleadas del Mediterráneo." },
    "Chequia": { flag:"🇨🇿", capital:"Praga", population:"≈ 10,9 millones", landmark:"Puente de Carlos", fact:"Chequia se encuentra entre los países que más cerveza consumen por persona." },
    "Dinamarca": { flag:"🇩🇰", capital:"Copenhague", population:"≈ 6,0 millones", landmark:"Puerto de Nyhavn", fact:"Su bandera, el Dannebrog, es una de las banderas nacionales más antiguas." },
    "Eslovaquia": { flag:"🇸🇰", capital:"Bratislava", population:"≈ 5,4 millones", landmark:"Castillo de Bratislava", fact:"Es uno de los países europeos con más castillos y fortalezas por habitante." },
    "Eslovenia": { flag:"🇸🇮", capital:"Liubliana", population:"≈ 2,1 millones", landmark:"Lago Bled", fact:"La apicultura es una tradición tan importante que las colmenas se decoran a mano." },
    "España": { flag:"🇪🇸", capital:"Madrid", population:"≈ 48,6 millones", landmark:"Sagrada Familia", fact:"España está formada por 17 comunidades autónomas y dos ciudades autónomas." },
    "Estonia": { flag:"🇪🇪", capital:"Tallin", population:"≈ 1,4 millones", landmark:"Centro histórico de Tallin", fact:"Estonia fue pionera en ofrecer votación por internet en elecciones nacionales." },
    "Finlandia": { flag:"🇫🇮", capital:"Helsinki", population:"≈ 5,6 millones", landmark:"Fortaleza de Suomenlinna", fact:"La sauna forma parte de la vida cotidiana y hay millones de ellas en el país." },
    "Francia": { flag:"🇫🇷", capital:"París", population:"≈ 68,4 millones", landmark:"Torre Eiffel", fact:"Francia es el país más visitado del mundo por turistas internacionales." },
    "Grecia": { flag:"🇬🇷", capital:"Atenas", population:"≈ 10,4 millones", landmark:"Acrópolis de Atenas", fact:"La democracia y los Juegos Olímpicos tienen sus raíces en la antigua Grecia." },
    "Hungría": { flag:"🇭🇺", capital:"Budapest", population:"≈ 9,6 millones", landmark:"Parlamento de Budapest", fact:"El cubo de Rubik fue inventado por el húngaro Ernő Rubik." },
    "Irlanda": { flag:"🇮🇪", capital:"Dublín", population:"≈ 5,4 millones", landmark:"Acantilados de Moher", fact:"La festividad de Halloween tiene su origen en una tradición celta irlandesa." },
    "Italia": { flag:"🇮🇹", capital:"Roma", population:"≈ 58,9 millones", landmark:"Coliseo de Roma", fact:"Italia cuenta con más lugares declarados Patrimonio de la Humanidad que cualquier otro país." },
    "Letonia": { flag:"🇱🇻", capital:"Riga", population:"≈ 1,9 millones", landmark:"Casco histórico de Riga", fact:"Riga tiene una de las mayores colecciones de arquitectura art nouveau de Europa." },
    "Lituania": { flag:"🇱🇹", capital:"Vilna", population:"≈ 2,9 millones", landmark:"Torre de Gediminas", fact:"Lituania fue el último país europeo en adoptar oficialmente el cristianismo." },
    "Luxemburgo": { flag:"🇱🇺", capital:"Luxemburgo", population:"≈ 0,7 millones", landmark:"Casamatas del Bock", fact:"Es uno de los países más pequeños de Europa y uno de los más ricos por habitante." },
    "Malta": { flag:"🇲🇹", capital:"La Valeta", population:"≈ 0,6 millones", landmark:"Templos de Ħaġar Qim", fact:"Sus templos megalíticos son más antiguos que las pirámides de Egipto." },
    "Países Bajos": { flag:"🇳🇱", capital:"Ámsterdam", population:"≈ 18,0 millones", landmark:"Molinos de Kinderdijk", fact:"Hay más bicicletas que habitantes en el país." },
    "Polonia": { flag:"🇵🇱", capital:"Varsovia", population:"≈ 36,6 millones", landmark:"Castillo de Wawel", fact:"Marie Curie nació en Varsovia antes de desarrollar su carrera en Francia." },
    "Portugal": { flag:"🇵🇹", capital:"Lisboa", population:"≈ 10,6 millones", landmark:"Torre de Belém", fact:"Portugal mantiene la alianza diplomática más antigua todavía vigente." },
    "Rumanía": { flag:"🇷🇴", capital:"Bucarest", population:"≈ 19,0 millones", landmark:"Castillo de Bran", fact:"El Palacio del Parlamento de Bucarest es uno de los edificios administrativos más grandes del mundo." },
    "Suecia": { flag:"🇸🇪", capital:"Estocolmo", population:"≈ 10,6 millones", landmark:"Museo Vasa", fact:"El Premio Nobel se entrega cada año en Estocolmo, excepto el de la Paz." }
};

const FLAG_CODES = {
    "Alemania":"de", "Austria":"at", "Bélgica":"be", "Bulgaria":"bg", "Croacia":"hr",
    "Chipre":"cy", "Chequia":"cz", "Dinamarca":"dk", "Eslovaquia":"sk", "Eslovenia":"si",
    "España":"es", "Estonia":"ee", "Finlandia":"fi", "Francia":"fr", "Grecia":"gr",
    "Hungría":"hu", "Irlanda":"ie", "Italia":"it", "Letonia":"lv", "Lituania":"lt",
    "Luxemburgo":"lu", "Malta":"mt", "Países Bajos":"nl", "Polonia":"pl", "Portugal":"pt",
    "Rumanía":"ro", "Suecia":"se"
};

function flagSources(country, width = 40, height = 30){
    const code = FLAG_CODES[country];
    return {
        src: `https://flagcdn.com/${width}x${height}/${code}.png`,
        srcset: `https://flagcdn.com/${width * 2}x${height * 2}/${code}.png 2x, https://flagcdn.com/${width * 3}x${height * 3}/${code}.png 3x`
    };
}

const initialCountries = Object.keys(COUNTRY_DATA);
let countries = [...initialCountries];

const canvas = document.getElementById("wheel");
const ctx = canvas.getContext("2d");
const setupScreen = document.getElementById("setupScreen");
const gameScreen = document.getElementById("gameScreen");
const participantCountInput = document.getElementById("participantCount");
const nameFields = document.getElementById("nameFields");
const setupError = document.getElementById("setupError");
const startGameBtn = document.getElementById("startGame");
const spinBtn = document.getElementById("spin");
const shuffleBtn = document.getElementById("shuffle");
const stage = document.getElementById("stage");
const currentPlayer = document.getElementById("currentPlayer");
const historyList = document.getElementById("history");
const eliminatedCount = document.getElementById("eliminatedCount");
const remainingList = document.getElementById("remainingList");
const remainingPanelCount = document.getElementById("remainingPanelCount");
const eliminatedIndicator = document.getElementById("eliminatedIndicator");
const modal = document.getElementById("modal");
const modalContent = document.getElementById("modalContent");
const modalFlag = document.getElementById("modalFlag");
const modalName = document.getElementById("modalName");
const modalTag = document.getElementById("modalTag");
const modalCapital = document.getElementById("modalCapital");
const modalPopulation = document.getElementById("modalPopulation");
const modalLandmark = document.getElementById("modalLandmark");
const modalFact = document.getElementById("modalFact");
const modalClose = document.getElementById("modalClose");
const modalContinue = document.getElementById("modalContinue");
const modalPrev = document.getElementById("modalPrev");
const modalNext = document.getElementById("modalNext");
const pointer = document.querySelector(".pointer");
const milestoneModal = document.getElementById("milestoneModal");
const milestoneTitle = document.getElementById("milestoneTitle");
const milestoneLast = document.getElementById("milestoneLast");
const milestoneList = document.getElementById("milestoneList");
const milestoneProgressText = document.getElementById("milestoneProgressText");
const milestoneProgressFill = document.getElementById("milestoneProgressFill");
const milestoneClose = document.getElementById("milestoneClose");
const milestoneContinue = document.getElementById("milestoneContinue");
const welcomeModal = document.getElementById("welcomeModal");
const welcomeClose = document.getElementById("welcomeClose");
const welcomeContinue = document.getElementById("welcomeContinue");

const welcomeSeenKey = "ruletaUEWelcomeSeen";
let welcomeSeen = false;
try{
    welcomeSeen = localStorage.getItem(welcomeSeenKey) === "true";
} catch(_error){}

let rotation = 0;
let spinning = false;
let gameFinished = false;
let audioCtx;
let tickActive = false;
let lastTick = -1;
let modalCountry = "";
let modalIndex = -1;
let players = [];
let currentPlayerIndex = 0;
let turnOrder = [];
let turnOrderPosition = 0;
let pendingTurnAdvance = false;
let pendingMilestone = null;
let lastEliminated = "";
let pointerAngle = 0;
let pointerVelocity = 0;
let pointerSettling = false;
let pointerPhysicsFrame = 0;

function drawWheel(){
    const size = canvas.width;
    const center = size / 2;
    // Deja solo el espacio técnico necesario para que los segmentos lleguen
    // hasta el borde interior del aro naranja, sin un hueco transparente.
    const radius = center - 6;
    const angle = (Math.PI * 2) / countries.length;

    ctx.clearRect(0, 0, size, size);
    countries.forEach((country, i) => {
        const start = i * angle;
        const end = start + angle;

        ctx.beginPath();
        ctx.moveTo(center, center);
        ctx.arc(center, center, radius, start, end);
        ctx.closePath();
        ctx.fillStyle = `hsl(${i * 360 / countries.length}, 68%, 50%)`;
        ctx.fill();
        ctx.strokeStyle = "rgba(8,13,27,.75)";
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.save();
        ctx.translate(center, center);
        ctx.rotate(start + angle / 2);
        ctx.textAlign = "right";
        ctx.fillStyle = "white";
        ctx.font = `${countries.length <= 10 ? 16 : 14}px Inter, Arial, sans-serif`;
        ctx.fillText(country, radius - 16, 5);
        ctx.restore();

        // Puntos de referencia en los dos extremos exteriores del segmento.
        ctx.save();
        ctx.translate(center, center);
        [start, end].forEach(edgeAngle => {
            ctx.save();
            ctx.rotate(edgeAngle);
            ctx.beginPath();
            ctx.arc(radius - 3, 0, 5.5, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(255,255,255,.95)";
            ctx.fill();
            ctx.restore();
        });
        ctx.restore();
    });
}

function updateStage(){
    stage.className = "stage";
    if(countries.length === 1){
        stage.textContent = "🏆 Ganador final";
    } else if(countries.length <= 3){
        stage.textContent = `Top 3 · ${countries.length} países`;
        stage.classList.add("top-3");
    } else if(countries.length <= 5){
        stage.textContent = `Top 5 · ${countries.length} países`;
        stage.classList.add("top-5");
    } else if(countries.length <= 10){
        stage.textContent = `Top 10 · ${countries.length} países`;
        stage.classList.add("top-10");
    } else {
        stage.textContent = `Ronda inicial · ${countries.length} países`;
    }
}

function renderRemaining(){
    const percentage = countries.length ? 100 / countries.length : 0;
    const percentageText = `${percentage.toFixed(1).replace(".", ",")}%`;
    remainingList.innerHTML = "";
    countries.forEach(country => {
        const li = document.createElement("li");
        const button = document.createElement("button");
        button.type = "button";
        button.title = `Ver información de ${country}`;

        const flag = document.createElement("img");
        flag.className = "country-flag";
        const sources = flagSources(country);
        flag.src = sources.src;
        flag.srcset = sources.srcset;
        flag.width = 40;
        flag.height = 30;
        flag.alt = `Bandera de ${country}`;
        const name = document.createElement("span");
        name.className = "country-name";
        name.textContent = country;
        const probability = document.createElement("span");
        probability.className = "country-prob";
        probability.textContent = percentageText;
        button.append(flag, name, probability);
        button.addEventListener("click", () => showModal(country, "remaining"));
        li.appendChild(button);
        remainingList.appendChild(li);
    });
    remainingPanelCount.textContent = countries.length;
}

function updateInterface(){
    drawWheel();
    updateStage();
    renderRemaining();
    eliminatedCount.textContent = Object.keys(COUNTRY_DATA).length - countries.length;
}

updateInterface();

/* ---------- Configuración y turnos ---------- */
function participantCount(){
    const value = Number.parseInt(participantCountInput.value, 10);
    return Number.isFinite(value) ? Math.min(20, Math.max(2, value)) : 2;
}

function renderNameFields(){
    const previousNames = [...nameFields.querySelectorAll(".name-input")].map(input => input.value);
    const count = participantCount();
    participantCountInput.value = count;
    nameFields.innerHTML = "";
    for(let i = 0; i < count; i++){
        const input = document.createElement("input");
        input.className = "name-input";
        input.type = "text";
        input.maxLength = 30;
        input.placeholder = `Persona ${i + 1}`;
        input.setAttribute("aria-label", `Nombre de la persona ${i + 1}`);
        input.value = previousNames[i] || "";
        nameFields.appendChild(input);
    }
}

function updatePlayersPanel(){
    currentPlayer.textContent = players[currentPlayerIndex] || "—";
}

function shuffledTurnOrder(previousPlayer = -1){
    const order = players.map((_, index) => index);
    for(let i = order.length - 1; i > 0; i--){
        const randomIndex = Math.floor(Math.random() * (i + 1));
        [order[i], order[randomIndex]] = [order[randomIndex], order[i]];
    }
    if(order.length > 1 && order[0] === previousPlayer){
        [order[0], order[1]] = [order[1], order[0]];
    }
    return order;
}

function advanceTurn(){
    if(players.length < 2) return;
    turnOrderPosition++;
    if(turnOrderPosition >= turnOrder.length){
        turnOrder = shuffledTurnOrder(currentPlayerIndex);
        turnOrderPosition = 0;
    }
    currentPlayerIndex = turnOrder[turnOrderPosition];
    updatePlayersPanel();
}

participantCountInput.addEventListener("change", renderNameFields);
startGameBtn.addEventListener("click", () => {
    const count = participantCount();
    const names = [...nameFields.querySelectorAll(".name-input")].map(input => input.value.trim());
    setupError.textContent = "";
    if(names.length !== count || names.some(name => !name)){
        setupError.textContent = "Escribe un nombre para cada participante.";
        return;
    }

    players = names;
    turnOrder = shuffledTurnOrder();
    turnOrderPosition = 0;
    currentPlayerIndex = turnOrder[0];
    pendingTurnAdvance = false;
    pendingMilestone = null;
    lastEliminated = "";
    milestoneModal.classList.remove("show");
    gameFinished = false;
    countries = [...initialCountries];
    historyList.innerHTML = '<li class="empty">Aún no hay eliminados</li>';
    eliminatedIndicator.innerHTML = 'Eliminado:&nbsp;<strong>—</strong>';
    spinBtn.textContent = "Girar la ruleta";
    spinBtn.disabled = false;
    shuffleBtn.disabled = false;
    modal.classList.remove("show");
    updatePlayersPanel();
    updateInterface();
    setupScreen.classList.add("is-hidden");
    gameScreen.classList.remove("is-hidden");
    spinBtn.focus({ preventScroll: true });
    if(!welcomeSeen){
        welcomeSeen = true;
        try{
            localStorage.setItem(welcomeSeenKey, "true");
        } catch(_error){}
        welcomeModal.classList.add("show");
    }
});

renderNameFields();
updatePlayersPanel();

/* ---------- Sonido de la ruleta y de la revelación ---------- */
function getAudioCtx(){
    if(!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if(audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
}

function bumpPointer(intensity = 1){
    if(!pointer) return;
    // Impulso angular: simula el golpe del pin contra el flapper.
    // Se acumula en velocidad para que también se note a alta velocidad.
    pointerVelocity -= (520 + Math.random() * 260) * intensity;
    pointerVelocity = Math.max(pointerVelocity, -2200);
    // Da un desplazamiento inmediato para que el golpe se vea incluso en frames muy rápidos.
    pointerAngle = Math.max(pointerAngle - (4.5 * intensity), -55);
    if(!pointerSettling) startPointerPhysics();
}

function startPointerPhysics(){
    if(pointerSettling || !pointer) return;
    pointerSettling = true;
    let last = performance.now();

    const step = (now) => {
        const dt = Math.min((now - last) / 1000, 0.032); // evita saltos grandes tras pestañas inactivas
        last = now;

        // Resorte de retorno + amortiguación (comportamiento de flapper real).
        const spring = -320 * pointerAngle;
        const damping = -14 * pointerVelocity;
        pointerVelocity += (spring + damping) * dt;
        pointerAngle += pointerVelocity * dt;

        // Límites físicos para que no se descontrole.
        if(pointerAngle < -55){
            pointerAngle = -55;
            pointerVelocity *= 0.2;
        }
        if(pointerAngle > 14){
            pointerAngle = 14;
            pointerVelocity *= 0.2;
        }

        pointer.style.transform = `translateX(-50%) rotate(${pointerAngle.toFixed(2)}deg)`;

        if(Math.abs(pointerAngle) < 0.08 && Math.abs(pointerVelocity) < 8){
            pointerAngle = 0;
            pointerVelocity = 0;
            pointer.style.transform = "translateX(-50%) rotate(0deg)";
            pointerSettling = false;
            return;
        }
        pointerPhysicsFrame = requestAnimationFrame(step);
    };
    pointerPhysicsFrame = requestAnimationFrame(step);
}

function stopPointerMotion(){
    if(pointerPhysicsFrame){
        cancelAnimationFrame(pointerPhysicsFrame);
        pointerPhysicsFrame = 0;
    }
    pointerSettling = false;
    pointerAngle = 0;
    pointerVelocity = 0;
    if(pointer) pointer.style.transform = "translateX(-50%) rotate(0deg)";
}

function playTick(intensity = 1){
    const ac = getAudioCtx();
    const now = ac.currentTime;
    const duration = 0.045;

    // Capa de ruido: simula el golpe seco del flapper contra el pin.
    const bufferSize = Math.floor(ac.sampleRate * duration);
    const buffer = ac.createBuffer(1, bufferSize, ac.sampleRate);
    const data = buffer.getChannelData(0);
    for(let i = 0; i < bufferSize; i++){
        // Ruido con caída rápida para que suene a impacto, no a estática.
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 2.2);
    }
    const noise = ac.createBufferSource();
    noise.buffer = buffer;

    const highpass = ac.createBiquadFilter();
    highpass.type = "highpass";
    highpass.frequency.setValueAtTime(900, now);

    const bandpass = ac.createBiquadFilter();
    bandpass.type = "bandpass";
    bandpass.frequency.setValueAtTime(2200 + Math.random() * 900, now);
    bandpass.Q.setValueAtTime(1.1, now);

    const noiseGain = ac.createGain();
    noiseGain.gain.setValueAtTime(0.0001, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.28 * intensity, now + 0.0015);
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    noise.connect(highpass);
    highpass.connect(bandpass);
    bandpass.connect(noiseGain);
    noiseGain.connect(ac.destination);
    noise.start(now);
    noise.stop(now + duration);

    // Capa tonal corta: aporta cuerpo de plástico/madera al "clack".
    const osc = ac.createOscillator();
    const oscGain = ac.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(700 + Math.random() * 180, now);
    osc.frequency.exponentialRampToValueAtTime(220 + Math.random() * 40, now + 0.028);
    oscGain.gain.setValueAtTime(0.0001, now);
    oscGain.gain.exponentialRampToValueAtTime(0.085 * intensity, now + 0.002);
    oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);
    osc.connect(oscGain);
    oscGain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + 0.045);

    // Pequeño golpe grave para dar sensación mecánica.
    const thump = ac.createOscillator();
    const thumpGain = ac.createGain();
    thump.type = "sine";
    thump.frequency.setValueAtTime(160 + Math.random() * 30, now);
    thump.frequency.exponentialRampToValueAtTime(90, now + 0.03);
    thumpGain.gain.setValueAtTime(0.0001, now);
    thumpGain.gain.exponentialRampToValueAtTime(0.05 * intensity, now + 0.002);
    thumpGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
    thump.connect(thumpGain);
    thumpGain.connect(ac.destination);
    thump.start(now);
    thump.stop(now + 0.055);
}

function updateWheelSound(currentRotation, segmentAngle){
    if(!tickActive) return;
    const currentTick = Math.floor(currentRotation / segmentAngle);
    if(currentTick > lastTick){
        const missedTicks = Math.min(currentTick - lastTick, 2);
        for(let i = 0; i < missedTicks; i++){
            // Si se perdieron frames, suaviza los ticks recuperados para evitar amontonamiento.
            const intensity = i === missedTicks - 1 ? 1 : 0.55;
            playTick(intensity);
            bumpPointer(intensity);
        }
        lastTick = currentTick;
    }
}

function playFinalClack(){
    bumpPointer(1.1);
    const ac = getAudioCtx();
    const now = ac.currentTime;

    // Golpe final más sólido cuando la ruleta se detiene.
    const bufferSize = Math.floor(ac.sampleRate * 0.09);
    const buffer = ac.createBuffer(1, bufferSize, ac.sampleRate);
    const data = buffer.getChannelData(0);
    for(let i = 0; i < bufferSize; i++){
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 1.8);
    }
    const noise = ac.createBufferSource();
    noise.buffer = buffer;
    const bandpass = ac.createBiquadFilter();
    bandpass.type = "bandpass";
    bandpass.frequency.setValueAtTime(1600, now);
    bandpass.Q.setValueAtTime(0.8, now);
    const noiseGain = ac.createGain();
    noiseGain.gain.setValueAtTime(0.0001, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.32, now + 0.002);
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
    noise.connect(bandpass);
    bandpass.connect(noiseGain);
    noiseGain.connect(ac.destination);
    noise.start(now);
    noise.stop(now + 0.09);

    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(240, now);
    osc.frequency.exponentialRampToValueAtTime(95, now + 0.12);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.2, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + 0.2);
}

function playRevealSound(){
    const ac = getAudioCtx();
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(280, now);
    osc.frequency.exponentialRampToValueAtTime(920, now + .28);
    gain.gain.setValueAtTime(.0001, now);
    gain.gain.exponentialRampToValueAtTime(.18, now + .035);
    gain.gain.exponentialRampToValueAtTime(.0001, now + .5);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + .52);

    const pop = ac.createOscillator();
    const popGain = ac.createGain();
    pop.type = "triangle";
    pop.frequency.setValueAtTime(660, now + .16);
    pop.frequency.exponentialRampToValueAtTime(1320, now + .25);
    popGain.gain.setValueAtTime(.0001, now + .16);
    popGain.gain.exponentialRampToValueAtTime(.12, now + .18);
    popGain.gain.exponentialRampToValueAtTime(.0001, now + .45);
    pop.connect(popGain);
    popGain.connect(ac.destination);
    pop.start(now + .16);
    pop.stop(now + .46);

    // Ruido filtrado muy breve: da sensación de abrir/revelar una tarjeta.
    const noiseBuffer = ac.createBuffer(1, Math.floor(ac.sampleRate * .32), ac.sampleRate);
    const noiseData = noiseBuffer.getChannelData(0);
    for(let i = 0; i < noiseData.length; i++) noiseData[i] = Math.random() * 2 - 1;
    const noise = ac.createBufferSource();
    const filter = ac.createBiquadFilter();
    const noiseGain = ac.createGain();
    noise.buffer = noiseBuffer;
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(900, now);
    filter.frequency.exponentialRampToValueAtTime(2800, now + .24);
    noiseGain.gain.setValueAtTime(.0001, now);
    noiseGain.gain.exponentialRampToValueAtTime(.045, now + .035);
    noiseGain.gain.exponentialRampToValueAtTime(.0001, now + .3);
    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(ac.destination);
    noise.start(now);
    noise.stop(now + .32);
}

function chime(){
    const ac = getAudioCtx();
    [880, 1108, 1318, 1760].forEach((frequency, i) => {
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        const start = ac.currentTime + i * .11;
        osc.type = "triangle";
        osc.frequency.value = frequency;
        gain.gain.setValueAtTime(.0001, start);
        gain.gain.exponentialRampToValueAtTime(.11, start + .025);
        gain.gain.exponentialRampToValueAtTime(.0001, start + .5);
        osc.connect(gain);
        gain.connect(ac.destination);
        osc.start(start);
        osc.stop(start + .52);
    });
}

function startSpinSound(){
    const ac = getAudioCtx();
    tickActive = true;
    lastTick = 0;
    const ready = ac.state === "suspended" ? ac.resume() : Promise.resolve();
    ready.then(() => {
        if(tickActive) playTick();
    });
}

function stopSpinSound(){
    tickActive = false;
}

/* ---------- Confeti ---------- */
const confettiCanvas = document.getElementById("confetti-canvas");
const cctx = confettiCanvas.getContext("2d");
function resizeConfetti(){
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
}
resizeConfetti();
window.addEventListener("resize", resizeConfetti);

function launchConfetti(){
    const colors = ["#f2b705", "#2563eb", "#ef4444", "#22c55e", "#eef1fb"];
    const pieces = Array.from({length: 160}, () => ({
        x: Math.random() * confettiCanvas.width,
        y: -20 - Math.random() * confettiCanvas.height * .3,
        w: 6 + Math.random() * 6,
        h: 8 + Math.random() * 10,
        color: colors[Math.floor(Math.random() * colors.length)],
        speedY: 2 + Math.random() * 3,
        speedX: -1.5 + Math.random() * 3,
        rot: Math.random() * 360,
        rotSpeed: -6 + Math.random() * 12
    }));

    let frame = 0;
    function animate(){
        cctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        pieces.forEach(piece => {
            piece.x += piece.speedX;
            piece.y += piece.speedY;
            piece.rot += piece.rotSpeed;
            cctx.save();
            cctx.translate(piece.x, piece.y);
            cctx.rotate(piece.rot * Math.PI / 180);
            cctx.fillStyle = piece.color;
            cctx.fillRect(-piece.w / 2, -piece.h / 2, piece.w, piece.h);
            cctx.restore();
        });
        frame++;
        if(frame < 230) requestAnimationFrame(animate);
        else cctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    }
    animate();
}

/* ---------- Ficha y navegación de países ---------- */
function fillModal(country, status){
    const data = COUNTRY_DATA[country];
    if(!data) return;
    modalCountry = country;
    const sources = flagSources(country, 80, 60);
    modalFlag.width = 80;
    modalFlag.height = 60;
    modalName.textContent = country;
    modalCapital.textContent = data.capital;
    modalPopulation.textContent = data.population;
    modalLandmark.textContent = data.landmark;
    modalFact.textContent = data.fact;
    modalContent.classList.toggle("winner", status === "winner");
    modalTag.className = "modal-tag";
    if(status === "winner"){
        modalTag.textContent = "🏆 Ganador final";
        modalTag.classList.add("win");
    } else if(status === "out"){
        modalTag.textContent = "❌ País eliminado";
        modalTag.classList.add("out");
    } else {
        modalTag.textContent = "🎯 País restante";
    }
    modalFlag.removeAttribute("src");
    modalFlag.removeAttribute("srcset");
    modalFlag.src = sources.src;
    modalFlag.srcset = sources.srcset;
    modalFlag.alt = `Bandera de ${country}`;
}

function showModal(country, status = "remaining"){
    stopPointerMotion();
    modalIndex = countries.indexOf(country);
    const sources = flagSources(country, 80, 60);
    const preload = new Image();
    let opened = false;
    preload.onload = openModal;
    preload.onerror = openModal;
    preload.src = sources.src;
    if(preload.complete) openModal();

    function openModal(){
        if(opened) return;
        opened = true;
        fillModal(country, status);
        modalContent.classList.toggle("simple-result", status !== "remaining");
        const arrowsDisabled = countries.length <= 1;
        modalPrev.disabled = arrowsDisabled;
        modalNext.disabled = arrowsDisabled;
        modal.classList.add("show");
    }
}

function navigateModal(direction){
    if(countries.length <= 1) return;
    let index = countries.indexOf(modalCountry);
    if(index === -1) index = direction > 0 ? countries.length - 1 : 0;
    index = (index + direction + countries.length) % countries.length;
    modalIndex = index;
    fillModal(countries[index], "remaining");
}

function closeModal(){
    modal.classList.remove("show");
    if(pendingMilestone !== null){
        const milestone = pendingMilestone;
        pendingMilestone = null;
        showMilestone(milestone);
        return;
    }
    if(pendingTurnAdvance){
        pendingTurnAdvance = false;
        advanceTurn();
    }
    if(!gameFinished && !spinning){
        spinBtn.disabled = false;
        shuffleBtn.disabled = false;
    }
}

modalClose.addEventListener("click", closeModal);
modalContinue.addEventListener("click", closeModal);
modalPrev.addEventListener("click", () => navigateModal(-1));
modalNext.addEventListener("click", () => navigateModal(1));
modal.addEventListener("click", event => {
    if(event.target === modal && !modalContent.classList.contains("simple-result")) closeModal();
});

function showMilestone(count){
    milestoneTitle.textContent = `¡Quedan ${count} países!`;
    milestoneLast.textContent = lastEliminated ? `Último eliminado: ${lastEliminated}` : "";
    milestoneList.innerHTML = "";
    countries.forEach(country => {
        const li = document.createElement("li");
        const flag = document.createElement("img");
        const sources = flagSources(country);
        flag.className = "country-flag";
        flag.src = sources.src;
        flag.srcset = sources.srcset;
        flag.width = 40;
        flag.height = 30;
        flag.alt = `Bandera de ${country}`;
        li.append(flag, document.createTextNode(country));
        milestoneList.appendChild(li);
    });

    const eliminated = initialCountries.length - countries.length;
    const thresholds = [20, 10, 5, 3];
    const nextThreshold = thresholds.find(threshold => threshold < count);
    const progressNote = nextThreshold
        ? `Eliminados ${eliminated} de 27 · próximo hito: ${nextThreshold} países`
        : `Eliminados ${eliminated} de 27 · próximos pasos: 2 países y el ganador`;
    milestoneProgressText.textContent = progressNote;
    milestoneProgressFill.style.width = `${(eliminated / initialCountries.length) * 100}%`;
    milestoneModal.classList.add("show");
}

function closeMilestone(){
    milestoneModal.classList.remove("show");
    if(pendingTurnAdvance){
        pendingTurnAdvance = false;
        advanceTurn();
    }
    if(!gameFinished && !spinning){
        spinBtn.disabled = false;
        shuffleBtn.disabled = false;
    }
}

milestoneClose.addEventListener("click", closeMilestone);
milestoneContinue.addEventListener("click", closeMilestone);
milestoneModal.addEventListener("click", event => {
    if(event.target === milestoneModal) closeMilestone();
});
document.addEventListener("keydown", event => {
    const isSpace = event.code === "Space" || event.key === " ";
    const tag = (event.target.tagName || "").toLowerCase();
    const isTyping = tag === "input" || tag === "textarea" || tag === "select" || event.target.isContentEditable;

    if(modal.classList.contains("show")){
        if(event.key === "Escape") closeModal();
        if(event.key === "ArrowLeft") navigateModal(-1);
        if(event.key === "ArrowRight") navigateModal(1);
        if(isSpace && !isTyping && tag !== "button"){
            event.preventDefault();
            closeModal();
        }
        return;
    }
    if(milestoneModal.classList.contains("show")){
        if(event.key === "Escape") closeMilestone();
        if(isSpace && !isTyping && tag !== "button"){
            event.preventDefault();
            closeMilestone();
        }
        return;
    }

    if(isSpace && !isTyping && tag !== "button"){
        event.preventDefault();
        if(!gameScreen.classList.contains("is-hidden") && !spinning && !gameFinished && countries.length > 1){
            spinBtn.click();
        }
    }
});

/* ---------- Historial ---------- */
function addToHistory(country, eliminationNumber){
    const empty = historyList.querySelector(".empty");
    if(empty) empty.remove();
    const li = document.createElement("li");
    li.title = `Ver información de ${country}`;
    const number = document.createElement("span");
    number.className = "n";
    number.textContent = eliminationNumber;
    const flag = document.createElement("img");
    const sources = flagSources(country);
    flag.className = "country-flag";
    flag.src = sources.src;
    flag.srcset = sources.srcset;
    flag.width = 40;
    flag.height = 30;
    flag.alt = `Bandera de ${country}`;
    li.append(number, flag, document.createTextNode(country));
    li.addEventListener("click", () => showModal(country, "out"));
    historyList.prepend(li);
}

/* ---------- Aleatorizar el orden de los países ---------- */
shuffleBtn.addEventListener("click", () => {
    if(spinning || gameFinished || countries.length < 2) return;
    for(let i = countries.length - 1; i > 0; i--){
        const randomIndex = Math.floor(Math.random() * (i + 1));
        [countries[i], countries[randomIndex]] = [countries[randomIndex], countries[i]];
    }
    updateInterface();
});

function animateWheel(targetRotation, segmentAngle, onComplete){
    const duration = 4600;
    const startedAt = performance.now();
    canvas.style.transition = "none";

    function frame(now){
        const progress = Math.min((now - startedAt) / duration, 1);
        const easedProgress = 1 - Math.pow(1 - progress, 3);
        const currentRotation = targetRotation * easedProgress;
        canvas.style.transform = `rotate(${currentRotation}deg)`;
        updateWheelSound(currentRotation, segmentAngle);
        if(progress < 1){
            requestAnimationFrame(frame);
        } else {
            canvas.style.transform = `rotate(${targetRotation}deg)`;
            stopSpinSound();
            playFinalClack();
            onComplete();
        }
    }

    requestAnimationFrame(frame);
}

/* ---------- Lógica de giro ---------- */
spinBtn.addEventListener("click", () => {
    if(spinning || gameFinished) return;
    if(countries.length === 1){
        return;
    }

    spinning = true;
    spinBtn.disabled = true;
    shuffleBtn.disabled = true;
    const winnerIndex = Math.floor(Math.random() * countries.length);
    const eliminationNumber = countries.length;
    const segmentAngle = 360 / countries.length;
    const spins = 7;
    const centerOfSegment = winnerIndex * segmentAngle + segmentAngle / 2;
    let targetRotation = 270 - centerOfSegment;
    targetRotation = ((targetRotation % 360) + 360) % 360;

    rotation = spins * 360 + targetRotation;
    startSpinSound();

    animateWheel(rotation, segmentAngle, () => {
        const eliminated = countries[winnerIndex];
        eliminatedIndicator.innerHTML = `Eliminado:&nbsp;<strong>${eliminated}</strong>`;
        lastEliminated = eliminated;
        const isFinal = countries.length === 2;
        countries.splice(winnerIndex, 1);
        addToHistory(eliminated, eliminationNumber);

        canvas.style.transition = "none";
        rotation = 0;
        canvas.style.transform = "rotate(0deg)";

        updateInterface();
        spinning = false;
        playRevealSound();

        if(isFinal){
            gameFinished = true;
            spinBtn.textContent = "Finalizado";
            spinBtn.disabled = true;
            chime();
            showModal(countries[0], "winner");
            launchConfetti();
        } else {
            pendingTurnAdvance = true;
            if([20, 10, 5, 3].includes(countries.length)){
                pendingMilestone = countries.length;
            }
            showModal(eliminated, "out");
        }
    });
});

function closeWelcome(){
    welcomeModal.classList.remove("show");
}

welcomeClose.addEventListener("click", closeWelcome);
welcomeContinue.addEventListener("click", closeWelcome);
welcomeModal.addEventListener("click", event => {
    if(event.target === welcomeModal) closeWelcome();
});
document.addEventListener("keydown", event => {
    if(event.key === "Escape" && welcomeModal.classList.contains("show")) closeWelcome();
});
