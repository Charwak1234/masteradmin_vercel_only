function initializeControlledBy(){

    console.log("Controlled By Loaded");

    loadControlledData();

}
/*

====================================================

BACKEND

GET

/api/controlled-by

Expected Response

{

public:[

{id:1,name:"Government Hospital"},

{id:2,name:"Municipal Corporation"}

],

private:[

{id:11,name:"Private Hospital"},

{id:12,name:"Trust Hospital"}

],

selected:2

}

Project Admin can

Add

Update

Delete

Frontend automatically renders latest list.

====================================================

*/

let publicSystems=[];

let privateSystems=[];

let selectedControlled=null;



function initializeControlledBy(){

    loadControlledData();

}



async function loadControlledData(){

    /*

    Backend API Here

    */

    publicSystems=[

        {id:1,name:"Government Hospital"},

        {id:2,name:"Municipal Corporation"},

        {id:3,name:"District Health Office"}

    ];



    privateSystems=[

        {id:11,name:"Private Hospital"},

        {id:12,name:"Private Clinic"},

        {id:13,name:"Trust Hospital"}

    ];



    selectedControlled=2;



    createControlledCards(

        publicSystems,

        "publicGrid"

    );



    createControlledCards(

        privateSystems,

        "privateGrid"

    );



    updateSelected();

    initializeControlledSearch();

}



function createControlledCards(data,containerId){

    const grid=document.getElementById(containerId);

    grid.innerHTML="";



    data.forEach(item=>{

        const first=item.name.charAt(0).toUpperCase();



        grid.innerHTML+=`

        <div class="medical-card">

            <input

                type="radio"

                name="controlledBy"

                id="controlled${item.id}"

                value="${item.id}"

                ${selectedControlled===item.id?"checked":""}

                hidden>



            <label

                class="medical-label"

                for="controlled${item.id}">

                <div class="badge">

                    ${first}

                </div>

                <h3>

                    ${item.name}

                </h3>

                <p>

                    Healthcare Authority

                </p>

                <div class="tick">

                    <i class="fa-solid fa-check"></i>

                </div>

            </label>

        </div>

        `;

    });



    attachControlledEvents();

}



function attachControlledEvents(){

    document

    .querySelectorAll(

        "input[name='controlledBy']"

    )

    .forEach(radio=>{

        radio.addEventListener(

            "change",

            updateSelected

        );

    });

}



function updateSelected(){

    const checked=document.querySelector(

        "input[name='controlledBy']:checked"

    );



    const label=document.getElementById(

        "controlledSelectedName"

    );



    if(!checked){

        label.innerText="None";

        return;

    }



    label.innerText=

    checked.nextElementSibling.querySelector("h3").innerText;

}



function initializeControlledSearch(){

    const input=document.getElementById(

        "controlledSearch"

    );



    input.onkeyup=function(){

        const value=input.value.toLowerCase();



        createControlledCards(

            publicSystems.filter(x=>

                x.name.toLowerCase().includes(value)

            ),

            "publicGrid"

        );



        createControlledCards(

            privateSystems.filter(x=>

                x.name.toLowerCase().includes(value)

            ),

            "privateGrid"

        );

    };

}



/*

BACKEND

POST

/api/hospital/controlled-by

Payload

{

controlled_by:2

}

*/

document.addEventListener(

    "click",

    function(e){

        if(!e.target.closest(".save-controlled")){

            return;

        }



        const selected=document.querySelector(

            "input[name='controlledBy']:checked"

        );



        if(!selected){

            return;

        }



        showSuccessModal([

            "Controlled By details saved successfully.",

            "Your selected Healthcare Authority has been saved.",

            "This selection will automatically appear when you revisit this section.",

            "You may continue to the next section."

        ]);

    }

);
/* ==========================================================
                RESET BUTTON
========================================================== */

document.addEventListener(

    "click",

    function(event){

        const button = event.target.closest(".controlled-reset");

        if(!button){

            return;

        }

        document

            .querySelectorAll('input[name="controlledBy"]')

            .forEach(radio=>{

                radio.checked = false;

            });

        selectedControlled = null;

        document.getElementById(

            "controlledSelectedName"

        ).innerText = "None";

    }

);