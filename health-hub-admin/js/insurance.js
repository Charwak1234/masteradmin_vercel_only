/* ==========================================================
                    DUMMY DATA
========================================================== */

/*
==============================================================

BACKEND INTEGRATION

Replace this dummy array with API response.

Expected Response

[
    {
        id:1,
        name:"Star Health Insurance"
    },
    {
        id:2,
        name:"Niva Bupa"
    },
    {
        id:3,
        name:"ICICI Lombard"
    }
]

Project Admin can:

✔ Add Insurance Company
✔ Edit Insurance Company
✔ Delete Insurance Company

Frontend should automatically display whatever
backend returns.

==============================================================
*/

let insuranceCompanies = [

    {
        id:1,
        name:"Star Health Insurance"
    },

    {
        id:2,
        name:"Niva Bupa"
    },

    {
        id:3,
        name:"Care Health Insurance"
    },

    {
        id:4,
        name:"ICICI Lombard"
    },

    {
        id:5,
        name:"HDFC ERGO"
    },

    {
        id:6,
        name:"Aditya Birla Health"
    },

    {
        id:7,
        name:"Bajaj Allianz"
    },

    {
        id:8,
        name:"Reliance Health"
    },

    {
        id:9,
        name:"Future Generali"
    },

    {
        id:10,
        name:"New India Assurance"
    }

];


/* ==========================================================
            BACKEND SELECTED INSURANCE
========================================================== */

/*

Backend should return selected company ids.

Example

selectedInsurance = [2,5,8]

When Hospital Admin opens this page again,

Frontend should automatically check

2
5
8

*/

let selectedInsurance = [];


/* ==========================================================
                    INITIALIZE
========================================================== */

function initializeInsurance(){

    createInsuranceCards(

        insuranceCompanies

    );

    searchInsurance();

    insuranceButtons();

}


/* ==========================================================
                    CREATE CARDS
========================================================== */

function createInsuranceCards(data){

    const list = document.getElementById(

        "insuranceList"

    );

    list.innerHTML = "";

    data.forEach(company=>{

        const checked =

        selectedInsurance.includes(

            company.id

        )

        ?

        "checked"

        :

        "";

        const first =

        company.name

        .charAt(0)

        .toUpperCase();

        list.innerHTML += `

        <div class="insurance-item">

            <input

                type="checkbox"

                id="insurance${company.id}"

                value="${company.id}"

                ${checked}

            >

            <label

                class="insurance-card"

                for="insurance${company.id}"

            >

                <div class="insurance-left">

                    <div class="insurance-badge">

                        ${first}

                    </div>

                    <div>

                        <h4>

                            ${company.name}

                        </h4>

                        <p>

                            Insurance Company

                        </p>

                    </div>

                </div>

                <div class="insurance-check">

                    <i class="fa-solid fa-check"></i>

                </div>

            </label>

        </div>

        `;

    });

    attachInsuranceEvents();

    updateInsuranceCount();

}


/* ==========================================================
                    EVENTS
========================================================== */

function attachInsuranceEvents(){

    document

    .querySelectorAll(

        "#insuranceList input"

    )

    .forEach(box=>{

        box.addEventListener(

            "change",

            updateInsuranceCount

        );

    });

}


/* ==========================================================
                    UPDATE COUNT
========================================================== */

function updateInsuranceCount(){

    const checked =

    document.querySelectorAll(

        "#insuranceList input:checked"

    );

    document.getElementById(

        "insuranceSelectedCount"

    ).innerText = checked.length;

}


/* ==========================================================
                    SEARCH
========================================================== */

function searchInsurance(){

    document

    .getElementById(

        "insuranceSearch"

    )

    .addEventListener(

        "keyup",

        function(){

            const value =

            this.value

            .toLowerCase();

            const filtered =

            insuranceCompanies.filter(

                company=>

                company.name

                .toLowerCase()

                .includes(value)

            );

            createInsuranceCards(

                filtered

            );

        }

    );

}


/* ==========================================================
                    RESET
========================================================== */

function resetInsurance(){

    document

    .querySelectorAll(

        "#insuranceList input"

    )

    .forEach(box=>{

        box.checked = false;

    });

    updateInsuranceCount();

}


/* ==========================================================
                    SAVE
========================================================== */

function saveInsurance(){

    const selectedIds =

    [];

    document

    .querySelectorAll(

        "#insuranceList input:checked"

    )

    .forEach(box=>{

        selectedIds.push(

            Number(box.value)

        );

    });

    console.log(

        selectedIds

    );

    /*
    =========================================================

    BACKEND API

    POST

    [

        1,

        4,

        8

    ]

    OR

    [

        {
            insurance_id:1
        },

        {
            insurance_id:4
        }

    ]

    according to backend requirement.

    =========================================================
    */

    showSuccessModal([

        "Health Insurance Companies saved successfully.",

        "Selected insurance companies have been linked to this medical firm."

    ]);

}


/* ==========================================================
                    BUTTONS
========================================================== */

function insuranceButtons(){

    document

    .querySelector(

        ".insurance-reset"

    )

    .addEventListener(

        "click",

        resetInsurance

    );

    document

    .querySelector(

        ".insurance-save"

    )

    .addEventListener(

        "click",

        saveInsurance

    );

}