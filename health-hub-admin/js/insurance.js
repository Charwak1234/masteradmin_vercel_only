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

/*

BACKEND API

GET

/api/insurance-companies

Response

[
    {
        id:1,
        name:"Star Health Insurance",
        website:"https://www.starhealth.in"
    },
    {
        id:2,
        name:"Niva Bupa",
        website:"https://www.nivabupa.com"
    }
]

The website field will be used by the
"Visit Website" button in the Insurance
Directory page.

*/

let insuranceCompanies = [

    {
        id:1,
        name:"Star Health Insurance",
        website:"https://www.starhealth.in"
    },

    {
        id:2,
        name:"Niva Bupa",
        website:"https://www.nivabupa.com"
    },

    {
        id:3,
        name:"Care Health Insurance",
        website:"https://www.careinsurance.com"
    },

    {
        id:4,
        name:"ICICI Lombard",
        website:"https://www.icicilombard.com"
    },

    {
        id:5,
        name:"HDFC ERGO",
        website:"https://www.hdfcergo.com"
    },

    {
        id:6,
        name:"Aditya Birla Health",
        website:"https://www.adityabirlacapital.com/healthinsurance"
    },

    {
        id:7,
        name:"Bajaj Allianz",
        website:"https://www.bajajallianz.com"
    },

    {
        id:8,
        name:"Reliance Health",
        website:"https://www.reliancegeneral.co.in"
    },

    {
        id:9,
        name:"Future Generali",
        website:"https://general.futuregenerali.in"
    },

    {
        id:10,
        name:"New India Assurance",
        website:"https://www.newindia.co.in"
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

let insuranceSelectionPage = null;

let insuranceDirectoryPage = null;


/* ==========================================================
                    INITIALIZE
========================================================== */

function initializeInsurance(){
insuranceSelectionPage =
document.getElementById("insuranceSelectionPage");

insuranceDirectoryPage =
document.getElementById("insuranceDirectory");



    createInsuranceCards(
        insuranceCompanies
    );

    searchInsurance();

    insuranceButtons();

    initializeInsuranceDirectory();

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
/* ==========================================================
        INSURANCE DIRECTORY
========================================================== */

function initializeInsuranceDirectory(){

    const openButton =
    document.getElementById(
        "viewInsuranceCompanies"
    );

    const backButton =
    document.getElementById(
        "backToInsurance"
    );

    if(openButton){

        openButton.addEventListener(
            "click",
            openInsuranceDirectory
        );

    }

    if(backButton){

        backButton.addEventListener(
            "click",
            closeInsuranceDirectory
        );

    }

}
function openInsuranceDirectory(){

    insuranceSelectionPage.style.display =
    "none";

    insuranceDirectoryPage.style.display =
    "block";

    createInsuranceCompanyTable();

}
function closeInsuranceDirectory(){

    insuranceDirectoryPage.style.display =
    "none";

    insuranceSelectionPage.style.display =
    "block";

}
function createInsuranceCompanyTable(){

    const tbody =
    document.getElementById(
        "insuranceCompanyTableBody"
    );

    tbody.innerHTML = "";

    insuranceCompanies.forEach((company,index)=>{

        tbody.innerHTML += `

        <tr>

            <td>

                ${index+1}

            </td>

            <td>

                ${company.name}

            </td>

            <td>

                <button
                    class="primary-btn visit-insurance-btn"
                    data-link="${company.website || '#'}">

                    Visit Website

                </button>

            </td>

        </tr>

        `;

    });

}
/* ==========================================================
        VISIT WEBSITE
========================================================== */

document.addEventListener(
    "click",
    function(event){

        const button =
        event.target.closest(
            ".visit-insurance-btn"
        );

        if(!button){
            return;
        }

        const website =
        button.dataset.link;

        if(
            website &&
            website !== "#"
        ){

            window.open(
                website,
                "_blank"
            );

        }

    }
);