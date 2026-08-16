/* =========================================================
   MARAUDER'S MAP
   Main Application
========================================================= */


/* =========================================================
   ELEMENTS
========================================================= */

const mapViewport =
    document.getElementById("mapViewport");

const mapWorld =
    document.getElementById("mapWorld");

const zoomInButton =
    document.getElementById("zoomIn");

const zoomOutButton =
    document.getElementById("zoomOut");

const recenterButton =
    document.getElementById("recenter");


/* =========================================================
   MAP STATE
========================================================= */

let zoom = 1;

let offsetX = 0;
let offsetY = 0;

let dragging = false;

let dragStartX = 0;
let dragStartY = 0;

let startOffsetX = 0;
let startOffsetY = 0;


const MIN_ZOOM = 1;

const MAX_ZOOM = 5;

const ZOOM_FACTOR = 1.25;


/* =========================================================
   MAP TRANSFORM
========================================================= */

function updateMap() {

    mapWorld.style.transform =
        `translate(${offsetX}px, ${offsetY}px) scale(${zoom})`;

}


/* =========================================================
   ZOOM
========================================================= */

function setZoom(value) {

    zoom = Math.max(
        MIN_ZOOM,
        Math.min(MAX_ZOOM, value)
    );

    updateMap();

}


function zoomIn() {

    setZoom(
        zoom * ZOOM_FACTOR
    );

}


function zoomOut() {

    setZoom(
        zoom / ZOOM_FACTOR
    );

}


/* =========================================================
   ZOOM BUTTONS
========================================================= */

if (zoomInButton) {

    zoomInButton.addEventListener(
        "click",
        zoomIn
    );

}


if (zoomOutButton) {

    zoomOutButton.addEventListener(
        "click",
        zoomOut
    );

}


/* =========================================================
   RECENTER
========================================================= */

function recenter() {

    zoom = 1;

    offsetX = 0;

    offsetY = 0;

    updateMap();

}


if (recenterButton) {

    recenterButton.addEventListener(
        "click",
        recenter
    );

}


/* =========================================================
   MAP DRAGGING
========================================================= */

mapViewport.addEventListener(
    "pointerdown",
    event => {

        dragging = true;

        mapViewport.classList.add(
            "dragging"
        );

        dragStartX = event.clientX;

        dragStartY = event.clientY;

        startOffsetX = offsetX;

        startOffsetY = offsetY;

        mapViewport.setPointerCapture(
            event.pointerId
        );

    }
);


mapViewport.addEventListener(
    "pointermove",
    event => {

        if (!dragging) {
            return;
        }

        offsetX =
            startOffsetX +
            event.clientX -
            dragStartX;

        offsetY =
            startOffsetY +
            event.clientY -
            dragStartY;

        updateMap();

    }
);


mapViewport.addEventListener(
    "pointerup",
    event => {

        dragging = false;

        mapViewport.classList.remove(
            "dragging"
        );

        if (
            mapViewport.hasPointerCapture(
                event.pointerId
            )
        ) {

            mapViewport.releasePointerCapture(
                event.pointerId
            );

        }

    }
);


mapViewport.addEventListener(
    "pointercancel",
    () => {

        dragging = false;

        mapViewport.classList.remove(
            "dragging"
        );

    }
);


/* =========================================================
   MOUSE WHEEL ZOOM
========================================================= */

mapViewport.addEventListener(
    "wheel",
    event => {

        event.preventDefault();

        if (event.deltaY < 0) {

            zoomIn();

        } else {

            zoomOut();

        }

    },
    {
        passive: false
    }
);


/* =========================================================
   CLOCK
========================================================= */

function updateClock() {

    const now = new Date();


    const timeElement =
        document.getElementById(
            "clockTime"
        );


    const dateElement =
        document.getElementById(
            "clockDate"
        );


    if (timeElement) {

        timeElement.textContent =
            now.toLocaleTimeString(
                "en-IN",
                {
                    hour12: true
                }
            );

    }


    if (dateElement) {

        dateElement.textContent =
            now.toLocaleDateString(
                "en-IN",
                {
                    day: "numeric",
                    month: "long",
                    year: "numeric"
                }
            );

    }

}


updateClock();


setInterval(
    updateClock,
    1000
);


/* =========================================================
   HIDE / SHOW NAMES
========================================================= */

const toggleNames =
    document.getElementById(
        "toggleNames"
    );


if (toggleNames) {

    toggleNames.addEventListener(
        "click",
        () => {

            document.body.classList.toggle(
                "names-hidden"
            );


            toggleNames.textContent =
                document.body.classList.contains(
                    "names-hidden"
                )
                    ? "SHOW NAMES"
                    : "HIDE NAMES";

        }
    );

}


/* =========================================================
   SEARCH
========================================================= */

const searchInput =
    document.getElementById(
        "searchInput"
    );


const searchButton =
    document.getElementById(
        "searchButton"
    );


function performSearch() {

    if (!searchInput) {
        return;
    }


    const query =
        searchInput.value.trim();


    if (!query) {
        return;
    }


    console.log(
        "Searching for:",
        query
    );

}


if (searchButton) {

    searchButton.addEventListener(
        "click",
        performSearch
    );

}


if (searchInput) {

    searchInput.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Enter"
            ) {

                performSearch();

            }

        }
    );

}


/* =========================================================
   FOOTPRINT SYSTEM
========================================================= */

/*
    The footprint pair has a fixed internal origin:

        left foot  = 500,400
        right foot = 518,410

    We move the entire pair around the map.

    This will later become:

        person location
              ↓
        moveFootprints(x,y,direction)
*/


const footprintPair =
    document.getElementById(
        "demoFootprints"
    );


/* =========================================================
   MOVE FOOTPRINTS
========================================================= */

function moveFootprints(
    x,
    y,
    angle = 0
) {

    if (!footprintPair) {

        console.warn(
            "Footprint pair not found."
        );

        return;

    }


    const baseX = 509;

    const baseY = 405;


    footprintPair.setAttribute(
        "transform",
        `
        translate(
            ${x - baseX}
            ${y - baseY}
        )
        rotate(
            ${angle}
            ${baseX}
            ${baseY}
        )
        `
    );

}


/* =========================================================
   DEMO FOOTPRINT MOVEMENT
========================================================= */

let footprintX = 600;

let footprintY = 500;

let footprintDirection = 20;


/*
    Slowly move the footprints.

    This is ONLY a demo.

    Later this function will be replaced
    with real position data.
*/

function animateFootprints() {

    footprintX += 0.25;


    if (footprintX > 850) {

        footprintX = 600;

    }


    moveFootprints(
        footprintX,
        footprintY,
        footprintDirection
    );


    requestAnimationFrame(
        animateFootprints
    );

}

/* =========================================================
   CROWD SIMULATION
========================================================= */

const presenceCount =
    document.getElementById(
        "presenceCount"
    );


let simulatedPeople = 127;


function updatePresence() {

    if (!presenceCount) {
        return;
    }


    /*
        Small random movement.

        This is ONLY simulated data.
        Later this will come from
        the signal-processing backend.
    */

    const change =
        Math.floor(
            Math.random() * 7
        ) - 3;


    simulatedPeople += change;


    simulatedPeople =
        Math.max(
            20,
            Math.min(
                300,
                simulatedPeople
            )
        );


    presenceCount.textContent =
        simulatedPeople;

}


setInterval(
    updatePresence,
    2000
);

/* =========================================================
   PEOPLE SIMULATION
========================================================= */

const people = {

    "person-1": {
        x: 520,
        y: 420,
        targetX: 620,
        targetY: 500,
        speed: 0.05
    },

    "person-2": {
        x: 680,
        y: 510,
        targetX: 760,
        targetY: 430,
        speed: 0.0
    },

    "person-3": {
        x: 820,
        y: 430,
        targetX: 700,
        targetY: 500,
        speed: 0.1
    }

};


function movePerson(personId, person) {

    const dx =
        person.targetX - person.x;

    const dy =
        person.targetY - person.y;

    const distance =
        Math.sqrt(
            dx * dx +
            dy * dy
        );


    /* Reached destination */

    if (distance < 2) {

        const oldTargetX =
            person.targetX;

        const oldTargetY =
            person.targetY;


        /*
            Generate another destination
            inside our campus area.
        */

        person.targetX =
            300 +
            Math.random() * 650;

        person.targetY =
            280 +
            Math.random() * 330;

        return;

    }


    /* Movement direction */

    const directionX =
        dx / distance;

    const directionY =
        dy / distance;


    person.x +=
        directionX *
        person.speed;

    person.y +=
        directionY *
        person.speed;


    const element =
        document.getElementById(
            personId
        );


    if (!element) {
        return;
    }


    const angle =
        Math.atan2(
            dy,
            dx
        ) * 180 / Math.PI;

    element.setAttribute(
        "transform",
        `
        translate(${person.x} ${person.y})
        rotate(${angle})
        `
    );
}


function animatePeople() {

    Object.entries(
        people
    ).forEach(
        ([id, person]) => {

            movePerson(
                id,
                person
            );

        }
    );


    requestAnimationFrame(
        animatePeople
    );

}
/* =========================================================
   MAGIC MAP OPEN / CLOSE
========================================================= */

const magicIntro =
    document.getElementById(
        "magicIntro"
    );

const openMapButton =
    document.getElementById(
        "openMap"
    );

const mischiefButton =
    document.getElementById(
        "mischiefManaged"
    );


/* =========================================================
   OPEN MAP
========================================================= */

if (openMapButton) {

    openMapButton.addEventListener(
        "click",
        () => {

            document.body.classList.add(
                "map-open"
            );

        }
    );

}


/* =========================================================
   MISCHIEF MANAGED
========================================================= */

if (mischiefButton) {

    mischiefButton.addEventListener(
        "click",
        () => {

            document.body.classList.remove(
                "map-open"
            );

        }
    );

}

animatePeople();
/* Start demo movement */

animateFootprints();


/* =========================================================
   INITIALIZE MAP
========================================================= */

updateMap();