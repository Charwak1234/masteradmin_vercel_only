/* ==========================================================
                    MEDICAL FIRM TYPE
========================================================== */

/*
==============================================================

BACKEND RESPONSE

Replace this dummy array with API response.

Expected Response

[
    {
        id:1,
        category_name:"Hospital",
        subtypes:[
            {
                id:101,
                name:"Cardiology",
                selected:true
            },
            {
                id:102,
                name:"Neurology",
                selected:false
            }
        ]
    }
]

==============================================================
*/

const medicalFirmCategories = [

{
    id:1,
    category_name:"Hospital",
    subtypes:[
        {id:101,name:"Cardiology",selected:false},
        {id:102,name:"Neurology",selected:true},
        {id:103,name:"Orthopedic",selected:false},
        {id:104,name:"ENT",selected:false},
        {id:105,name:"ICU",selected:false},
        {id:106,name:"Radiology",selected:false}
    ]
},

{
    id:2,
    category_name:"Clinic",
    subtypes:[
        {id:201,name:"Dental Clinic",selected:true},
        {id:202,name:"Eye Clinic",selected:false},
        {id:203,name:"Skin Clinic",selected:false},
        {id:204,name:"Child Clinic",selected:false}
    ]
},

{
    id:3,
    category_name:"Pathology Lab",
    subtypes:[
        {id:301,name:"Blood Test",selected:true},
        {id:302,name:"Urine Test",selected:false},
        {id:303,name:"DNA Test",selected:false},
        {id:304,name:"Covid Test",selected:false}
    ]
}

];


/* ==========================================================
                GLOBAL VARIABLES
========================================================== */

let currentCategory = null;

let filteredTypes = [];



/* ==========================================================
                INITIALIZE
========================================================== */

function initializeMedicalFirmType(){

    loadMainCategories();

}


/* ==========================================================
                LOAD MAIN CATEGORY PAGE
========================================================== */

function loadMainCategories(){

    document.getElementById("medicalFirmMain").style.display="grid";

    document.getElementById("medicalFirmDetails").style.display="none";

    const container=document.getElementById("medicalFirmMain");

    container.innerHTML="";

    medicalFirmCategories.forEach(category=>{

        container.innerHTML+=`

        <div
            class="medical-category-card"
            data-id="${category.id}">

                <div class="medical-category-icon">

                    <span>

                        ${category.category_name.charAt(0).toUpperCase()}

                    </span>

                </div>

            <h3>

                ${category.category_name}

            </h3>

            <p>

                Click to configure all Medical Firm Types.

            </p>

            <div class="medical-category-arrow">

                <i class="fa-solid fa-arrow-right"></i>

            </div>

        </div>

        `;

    });


const colors = [

"#2563eb", // Blue
"#16a34a", // Green
"#dc2626", // Red
"#7c3aed", // Violet
"#ea580c", // Orange
"#0891b2", // Cyan
"#d97706", // Amber
"#0f766e", // Teal
"#e11d48", // Rose
"#4f46e5", // Indigo

"#0284c7", // Sky
"#65a30d", // Lime
"#b91c1c", // Dark Red
"#9333ea", // Purple
"#c2410c", // Deep Orange
"#0369a1", // Blue Cyan
"#15803d", // Dark Green
"#a21caf", // Magenta
"#0d9488", // Emerald Teal
"#ca8a04", // Yellow

"#be123c", // Crimson
"#4338ca", // Royal Blue
"#1d4ed8", // Bright Blue
"#059669", // Emerald
"#7e22ce", // Deep Purple
"#b45309", // Brown Gold
"#db2777", // Pink
"#155e75", // Ocean
"#166534", // Forest Green
"#92400e"  // Bronze

];

document
.querySelectorAll(".medical-category-card")
.forEach((card,index)=>{

    card.style.setProperty(

        "--accent",

        colors[index % colors.length]

    );

    card.addEventListener("click",()=>{

        openCategory(

            Number(card.dataset.id)

        );

    });

});

}
/* ==========================================================
                OPEN CATEGORY
========================================================== */

function openCategory(categoryId){

    currentCategory = medicalFirmCategories.find(

        item => item.id === categoryId

    );

    if(!currentCategory) return;

    document.getElementById("medicalFirmMain").style.display="none";

    document.getElementById("medicalFirmDetails").style.display="block";

    document.getElementById("firmTitle").innerText =
    currentCategory.category_name;

    document.getElementById("medicalSearch").value="";

    filteredTypes = [...currentCategory.subtypes];

    renderSubtypeCards(filteredTypes);

}


/* ==========================================================
                RENDER SUBTYPE CARDS
========================================================== */

function renderSubtypeCards(types){

    const list=document.getElementById("firmSubtypeList");

    list.innerHTML="";

    types.forEach(type=>{

        list.innerHTML += `

        <div
            class="firm-subtype-card ${type.selected ? "selected" : ""}"
            data-id="${type.id}">

            <div class="firm-check">

                <i class="fa-solid fa-check"></i>

            </div>

            <h4>

                ${type.name}

            </h4>

        </div>

        `;

    });

    initializeSubtypeSelection();

    updateSelectedCount();

}


/* ==========================================================
                CARD SELECTION
========================================================== */

function initializeSubtypeSelection(){

    document.querySelectorAll(".firm-subtype-card")

    .forEach(card=>{

        card.addEventListener("click",()=>{

            const id = Number(card.dataset.id);

            const subtype = currentCategory.subtypes.find(

                item=>item.id===id

            );

            subtype.selected = !subtype.selected;

            card.classList.toggle("selected");

            updateSelectedCount();

        });

    });

}


/* ==========================================================
                SELECTED COUNT
========================================================== */

function updateSelectedCount(){

    const count=currentCategory.subtypes.filter(

        item=>item.selected

    ).length;

    document.getElementById(

        "medicalSelectedCount"

    ).innerText=count;

}


/* ==========================================================
                SEARCH
========================================================== */

document.addEventListener(

    "input",

    function(event){

        if(event.target.id==="medicalSearch"){

            const value=event.target.value.toLowerCase();

            filteredTypes=currentCategory.subtypes.filter(item=>

                item.name.toLowerCase().includes(value)

            );

            renderSubtypeCards(filteredTypes);

        }

    }

);
/* ==========================================================
                BACK BUTTON
========================================================== */

document.addEventListener(

    "click",

    function(event){

        if(event.target.closest("#firmBack")){

            loadMainCategories();

        }

    }

);


/* ==========================================================
                RESET BUTTON
========================================================== */

document.addEventListener(

    "click",

    function(event){

        if(event.target.closest("#medicalResetButton")){

            if(!currentCategory){

                return;

            }

            currentCategory.subtypes.forEach(item=>{

                item.selected=false;

            });

            renderSubtypeCards(currentCategory.subtypes);

        }

    }

);


/* ==========================================================
                SAVE BUTTON
========================================================== */

document.addEventListener(

    "click",

    function(event){

        if(event.target.closest("#firmSave")){

            if(!currentCategory){

                return;

            }

            const selectedSubtypeIds=[];

            currentCategory.subtypes.forEach(item=>{

                if(item.selected){

                    selectedSubtypeIds.push(item.id);

                }

            });

            console.log({

                category_id:currentCategory.id,

                subtype_ids:selectedSubtypeIds

            });

            /*
            ===================================================

            BACKEND API

            POST

            {
                category_id:currentCategory.id,

                subtype_ids:selectedSubtypeIds
            }

            Example

            {
                category_id:1,

                subtype_ids:[101,104,106]
            }

            Save these subtype IDs against the
            currently logged-in Medical Firm.

            When the page is opened again,
            backend should return selected:true
            for previously selected subtypes.

            ===================================================
            */

            showSuccessModal([

                currentCategory.category_name +

                " types saved successfully."

            ]);

        }

    }

);