/* ==========================================================
                BACKEND INTEGRATION NOTES
=============================================================

This module should NEVER contain hardcoded Medical Systems
in production.

Project Admin Panel manages:
- Add Medical System
- Update Medical System
- Delete Medical System

Frontend should always request the latest list from backend.

Expected API

GET  /api/medical-systems

Response

[
    {
        "id":1,
        "name":"Allopathy"
    },
    {
        "id":2,
        "name":"Homeopathy"
    }
]

When Project Admin adds a new Medical System,
it should automatically appear here.

When Project Admin deletes one,
it should automatically disappear.

Save API

POST /api/hospital/medical-systems

Payload

{
    medical_systems:[1,2,5]
}

========================================================== */


/* ==========================================================
                    DEMO DATA
========================================================== */

let medicalSystems = [];



/**************************************************************
SELECTED SYSTEMS

Backend should return the IDs already selected by this
Medical Admin.

Example

selectedSystems = [1,3,5];

Then cards having id 1,3,5 will automatically appear selected.

**************************************************************/

let selectedSystems = [];


/* ==========================================================
                INITIALIZE PAGE
========================================================== */

function initializeMedicalSystem(){

    loadMedicalSystems();

}


/* ==========================================================
        LOAD MEDICAL SYSTEMS
========================================================== */

async function loadMedicalSystems(){

    /*

    BACKEND

    Replace this section with API call

    Example

    const response = await fetch("/api/medical-systems");

    medicalSystems = await response.json();

    */

/**************************************************************

BACKEND

Replace this demo data with API.

Expected Response

{

    systems:[

        {
            id:1,
            name:"Allopathy"
        },

        {
            id:2,
            name:"Homeopathy"
        }

    ],

    selected:[1,3]

}

**************************************************************/

medicalSystems=[

    {id:1,name:"Allopathy"},

    {id:2,name:"Homeopathy"},

    {id:3,name:"Ayurveda"},

    {id:4,name:"Unani"},

    {id:5,name:"Siddha"},

    {id:6,name:"Yoga Therapy"},

    {id:7,name:"Naturopathy"},

    {id:8,name:"Acupuncture"}

];

/* Demo Selected */

selectedSystems=[2,4];

    createCards(medicalSystems);

    searchMedicalSystems();

}


/* ==========================================================
                CREATE CARDS
========================================================== */

function createCards(data){

    const grid=document.getElementById("medicalGrid");

    if(!grid){

        return;

    }

    grid.innerHTML="";

    data.forEach(system=>{

        const first=system.name.charAt(0).toUpperCase();

        grid.innerHTML+=`

        <div class="medical-card">

            <input

                type="checkbox"

                id="system${system.id}"

                value="${system.id}"

                ${selectedSystems.includes(system.id) ? "checked" : ""}

                hidden>

            <label

                class="medical-label"

                for="system${system.id}">

                <div class="badge">

                    ${first}

                </div>

                <h3>

                    ${system.name}

                </h3>

                <p>

                    Health System

                </p>

                <div class="tick">

                    <i class="fa-solid fa-check"></i>

                </div>

            </label>

        </div>

        `;

    });

    attachEvents();

}


/* ==========================================================
                CHECKBOX EVENTS
========================================================== */

function attachEvents(){

    const checks=document.querySelectorAll(".medical-card input");

    checks.forEach(check=>{

        check.addEventListener(

            "change",

            updateSelected

        );

    });

}


/* ==========================================================
            UPDATE SELECTED COUNT
========================================================== */

function updateSelected(){

    const total=document.querySelectorAll(

        ".medical-card input:checked"

    ).length;

    document.getElementById(

        "selectedCount"

    ).innerText=total;

}


/* ==========================================================
                SEARCH
========================================================== */

function searchMedicalSystems(){

    const input=document.getElementById(

        "medicalSearch"

    );

    if(!input){

        return;

    }

    input.onkeyup=function(){

        const value=input.value.toLowerCase();

        const filtered=medicalSystems.filter(system=>

            system.name.toLowerCase().includes(value)

        );

        createCards(filtered);

    };

}


/* ==========================================================
        GET SELECTED IDS
========================================================== */

function getSelectedMedicalSystems(){

    const selected=[];

    document

    .querySelectorAll(".medical-card input:checked")

    .forEach(item=>{

        selected.push(Number(item.value));

    });

    return selected;

}

/*

====================================================

BACKEND SAVE API

POST /api/hospital/medical-systems

Payload

{

    medical_systems:[1,2,5]

}

Response

{

    success:true,

    message:"Saved Successfully"

}

Only after success=true
Frontend should display the success popup.

====================================================

*/
/* ==========================================================
            SAVE BUTTON
========================================================== */



/*

BACKEND REQUIREMENT

GET /api/medical-systems

Expected Response

{

    systems:[

        {
            id:1,
            name:"Allopathy"
        },

        {
            id:2,
            name:"Homeopathy"
        }

    ],

    selected:[1,2]

}

selected contains IDs already chosen by this Medical Admin.

Frontend will automatically check those cards.

*/
/* ==========================================================
            SAVE BUTTON
========================================================== */

/*

BACKEND

POST

/api/hospital/medical-systems

Payload

{

    medical_systems:[1,2,5]

}

Backend should save these IDs.

If success

return

{

    success:true,

    message:"Saved Successfully"

}

*/

document.addEventListener(

    "click",

    function(event){

        const button=event.target.closest(".save-medical-system");

        if(!button){

            return;

        }

        const selected=getSelectedMedicalSystems();

        console.log(selected);

        /*
        Backend API Call Here
        */

        /* -----------------------------------
                BACKEND SUCCESS
        ------------------------------------ */

        showMedicalSystemSuccess();

    }

);
/* ==========================================================
            SUCCESS POPUP
========================================================== */



function showMedicalSystemSuccess(){

    showSuccessModal([

        "Types of Medical & Health Systems saved successfully.",

        "Your selected Medical Systems have been saved.",

        "These selections will automatically appear whenever you open this section again.",

        "You may continue to the next section."

    ]);

}
/* ==========================================================
                RESET BUTTON
========================================================== */

document.addEventListener(

    "click",

    function(event){

        const button = event.target.closest(".medical-reset");

        if(!button){

            return;

        }

        document

            .querySelectorAll(".medical-card input")

            .forEach(check=>{

                check.checked = false;

            });

        updateSelected();

    }

);