/* ==========================================================
                    DUMMY DATA
========================================================== */

let therapies = [

    {id:1,name:"Physiotherapy"},

    {id:2,name:"Speech Therapy"},

    {id:3,name:"Occupational Therapy"},

    {id:4,name:"Psychotherapy"},

    {id:5,name:"Yoga Therapy"},

    {id:6,name:"Music Therapy"},

    {id:7,name:"Hydro Therapy"},

    {id:8,name:"Acupuncture Therapy"},

    {id:9,name:"Pain Management Therapy"},

    {id:10,name:"Respiratory Therapy"}

];

/* ==========================================================
                    INITIALIZE
========================================================== */

function initializeTherapies(){

    createTherapyCards(therapies);

    searchTherapies();

    therapyButtons();

}

/* ==========================================================
                    CREATE CARDS
========================================================== */

function createTherapyCards(data){

    const list = document.getElementById("therapyList");

    list.innerHTML = "";

    data.forEach(item=>{

        const first = item.name.charAt(0).toUpperCase();

            list.innerHTML += `

            <div class="therapy-item">

                <input
                    type="checkbox"
                    id="therapy${item.id}">

                <label
                    class="therapy-card"
                    for="therapy${item.id}">

                    <div class="therapy-left">

                        <div class="therapy-badge">

                            ${first}

                        </div>

                        <div>

                            <h4>

                                ${item.name}

                            </h4>

                            <p>

                                Therapy

                            </p>

                        </div>

                    </div>

                    <div class="therapy-check">

                        <i class="fa-solid fa-check"></i>

                    </div>

                </label>

            </div>

            `;

    });

    therapyEvents();

}

/* ==========================================================
                    EVENTS
========================================================== */

function therapyEvents(){

    document.querySelectorAll("#therapyList input")

    .forEach(check=>{

        check.addEventListener(

            "change",

            updateTherapyCount

        );

    });

}

/* ==========================================================
                    COUNT
========================================================== */

function updateTherapyCount(){

    document.getElementById(

        "therapySelectedCount"

    ).innerText =

    document.querySelectorAll(

        "#therapyList input:checked"

    ).length;

}

/* ==========================================================
                    SEARCH
========================================================== */

function searchTherapies(){

    document.getElementById("therapySearch")

    .addEventListener(

        "keyup",

        function(){

            const value = this.value.toLowerCase();

            createTherapyCards(

                therapies.filter(item=>

                    item.name.toLowerCase()

                    .includes(value)

                )

            );

        }

    );

}

/* ==========================================================
                    BUTTONS
========================================================== */

function therapyButtons(){

    document.querySelector(".therapy-reset")

    .addEventListener(

        "click",

        ()=>{

            document

            .querySelectorAll("#therapyList input")

            .forEach(box=>box.checked=false);

            updateTherapyCount();

        }

    );

    document.querySelector(".therapy-save")

    .addEventListener(

        "click",

        ()=>{

            showSuccessModal([

                "Therapies saved successfully.",

                "Backend integration will save the selected therapies."

            ]);

        }

    );

}