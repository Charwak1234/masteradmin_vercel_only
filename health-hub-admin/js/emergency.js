
/* ==========================================================
                VALIDATION WARNING POPUP
========================================================== */

function showValidationPopup(message, title = "Selection Required"){

    const popup =
        document.getElementById("validationPopup");

    const titleElement =
        document.getElementById("validationPopupTitle");

    const messageElement =
        document.getElementById("validationPopupMessage");

    const okButton =
        document.getElementById("validationPopupOkBtn");


    if(!popup){

        alert(message);

        return;

    }


    if(titleElement){

        titleElement.textContent =
            title;

    }


    if(messageElement){

        messageElement.textContent =
            message;

    }


    popup.style.display = "flex";


    if(okButton){

        okButton.onclick = function(){

            popup.style.display = "none";

        };

    }

}
/* ==========================================================
                    POLICE STATIONS
========================================================== */

let policeStations = [

    {
        id: 1,
        state: "Maharashtra",
        district: "Mumbai City",
        cityTaluka: "Mumbai City",
        villageTown: "*Mumbai City",
        nameOfPS: "Agripada Police Station",
        addressOfPS: "Agripada",
        pinCode: "OTHERPINCODE",
        addressMapLink: "https://yesji.in/RM347G",
        areaOfPS: "Urban",
        mobile: "",
        telephone: "02223070532"
    },

    {
        id: 2,
        state: "Maharashtra",
        district: "Mumbai Suburban",
        cityTaluka: "Andheri",
        villageTown: "*Andheri City",
        nameOfPS: "Andheri Police Station",
        addressOfPS: "Andheri Police Stn, Opp. Andheri Rly.Station, Vertex Junction, Andheri (E) Mumbai.",
        pinCode: "400053",
        addressMapLink: "https://yesji.in/OS87LZ",
        areaOfPS: "Urban",
        mobile: "",
        telephone: "02226831447"
    },

    {
        id: 3,
        state: "Maharashtra",
        district: "Mumbai Suburban",
        cityTaluka: "Andheri",
        villageTown: "Ambivali",
        nameOfPS: "Amboli Police Station",
        addressOfPS: "Patel Estate Road, Opp. Pushtikar Society, Jogeshwari (West), Mumbai – 400 102",
        pinCode: "400102",
        addressMapLink: "https://yesji.in/EK0AVW",
        areaOfPS: "Urban",
        mobile: "",
        telephone: "02226762003"
    },

    {
        id: 4,
        state: "Maharashtra",
        district: "Mumbai Suburban",
        cityTaluka: "Andheri",
        villageTown: "Vileparle",
        nameOfPS: "Airport Police Station",
        addressOfPS: "Airport Terminal Building, Terminal 1B Building, Near Gate No.01, Domestic Airport, CSIA, Vileparle (E), Mumbai, Maharashtra 400099",
        pinCode: "400056",
        addressMapLink: "https://yesji.in/KUCBXL",
        areaOfPS: "Urban",
        mobile: "",
        telephone: "02226156315"
    },

    {
        id: 5,
        state: "Maharashtra",
        district: "Mumbai Suburban",
        cityTaluka: "Borivali",
        villageTown: "Aare",
        nameOfPS: "Aarey Police Station",
        addressOfPS: "Near O.P.Garden, Dinkarrao Desai Marg, Aaery Colony, Near Chotta Kashmir Boating Club,Goregaon (E), Mumbai",
        pinCode: "400065",
        addressMapLink: "https://yesji.in/WYRAQO",
        areaOfPS: "Urban",
        mobile: "",
        telephone: "02229272484"
    },

    {
        id: 6,
        state: "Maharashtra",
        district: "Sindhudurg",
        cityTaluka: "Devgad",
        villageTown: "*Devgad City",
        nameOfPS: "DEVGAD POLICE STATION",
        addressOfPS: "DEVGAD",
        pinCode: "416613",
        addressMapLink: "https://yesji.in/KNO19F",
        areaOfPS: "Rural",
        mobile: "",
        telephone: "02364261333"
    },

    {
        id: 7,
        state: "Maharashtra",
        district: "Sindhudurg",
        cityTaluka: "Devgad",
        villageTown: "Vijaydurg",
        nameOfPS: "VIJAYDURG POLICE STATION",
        addressOfPS: "VIJAYDURG",
        pinCode: "416806",
        addressMapLink: "https://yesji.in/EK3HV7",
        areaOfPS: "Rural",
        mobile: "",
        telephone: "02364245300"
    },

    {
        id: 8,
        state: "Maharashtra",
        district: "Sindhudurg",
        cityTaluka: "Dodamarg",
        villageTown: "*Dodamarg City",
        nameOfPS: "Dodamarg Police Stations",
        addressOfPS: "Dodamarg",
        pinCode: "416512",
        addressMapLink: "https://yesji.in/WA1BIO",
        areaOfPS: "Rural",
        mobile: "",
        telephone: "02363256650"
    },

    {
        id: 9,
        state: "Maharashtra",
        district: "Sindhudurg",
        cityTaluka: "Kudal",
        villageTown: "*Kudal City (CT)",
        nameOfPS: "KUDAL POLICE STATION",
        addressOfPS: "KUDAL",
        pinCode: "416520",
        addressMapLink: "https://yesji.in/DLAKF1",
        areaOfPS: "Rural",
        mobile: "",
        telephone: "02362222533"
    },

    {
        id: 10,
        state: "Maharashtra",
        district: "Sindhudurg",
        cityTaluka: "Kankavli",
        villageTown: "*Kankavli City (NP)",
        nameOfPS: "Kankavali Police Stations",
        addressOfPS: "Kankavali",
        pinCode: "416602",
        addressMapLink: "https://yesji.in/5QFB6U",
        areaOfPS: "Rural",
        mobile: "",
        telephone: "02367232033"
    },

    {
        id: 11,
        state: "Maharashtra",
        district: "Sindhudurg",
        cityTaluka: "Malwan",
        villageTown: "*MalwanCity (M Cl)",
        nameOfPS: "MALVAN POLICE STATION",
        addressOfPS: "MALVAN",
        pinCode: "416606",
        addressMapLink: "https://yesji.in/LF718M",
        areaOfPS: "Rural",
        mobile: "",
        telephone: "02365253533"
    },

    {
        id: 12,
        state: "Maharashtra",
        district: "Sindhudurg",
        cityTaluka: "Malwan",
        villageTown: "Achare",
        nameOfPS: "Achara Police Station",
        addressOfPS: "Achara",
        pinCode: "OTHERPINCODE",
        addressMapLink: "https://yesji.in/NPSRF0",
        areaOfPS: "Rural",
        mobile: "",
        telephone: "02365246100"
    },

    {
        id: 13,
        state: "Maharashtra",
        district: "Sindhudurg",
        cityTaluka: "Sawantwadi",
        villageTown: "*Sawantwadi City (M Cl)",
        nameOfPS: "SAWANTWADI POLICE STATION",
        addressOfPS: "SAWANTWADI",
        pinCode: "416510",
        addressMapLink: "https://yesji.in/08RV4C",
        areaOfPS: "Rural",
        mobile: "",
        telephone: "02363272064"
    },

    {
        id: 14,
        state: "Maharashtra",
        district: "Sindhudurg",
        cityTaluka: "Sawantwadi",
        villageTown: "Banda (CT)",
        nameOfPS: "Banda Police Station",
        addressOfPS: "Banda",
        pinCode: "416511",
        addressMapLink: "https://yesji.in/UVC2DR",
        areaOfPS: "Rural",
        mobile: "",
        telephone: "02363270233"
    },

    {
        id: 15,
        state: "Maharashtra",
        district: "Sindhudurg",
        cityTaluka: "Vengurla",
        villageTown: "*Vengurla City (M Cl)",
        nameOfPS: "VENGURLA POLICE STATION",
        addressOfPS: "VENGURLA",
        pinCode: "416516",
        addressMapLink: "https://yesji.in/OFV59Q",
        areaOfPS: "Rural",
        mobile: "",
        telephone: "02366263433"
    },

    {
        id: 16,
        state: "Maharashtra",
        district: "Sindhudurg",
        cityTaluka: "Vaibhavvadi",
        villageTown: "*Vaibhavvadi City",
        nameOfPS: "VAIBHAVWADI POLICE STATION",
        addressOfPS: "VAIBHAVWADI",
        pinCode: "416810",
        addressMapLink: "https://yesji.in/4Y2LCA",
        areaOfPS: "Rural",
        mobile: "",
        telephone: "02367237133"
    },

    {
        id: 17,
        state: "Maharashtra",
        district: "Kolhapur",
        cityTaluka: "Ajra",
        villageTown: "*Ajra City (CT)",
        nameOfPS: "Ajara Police Station",
        addressOfPS: "Amboli Gadhinglaj Rd, Jijamata Colony, Ajara, Maharashtra",
        pinCode: "416220",
        addressMapLink: "https://yesji.in/PCG0IH",
        areaOfPS: "Rural",
        mobile: "",
        telephone: "02323246133"
    },

    {
        id: 18,
        state: "Maharashtra",
        district: "Kolhapur",
        cityTaluka: "Bhudargad",
        villageTown: "*Bhudargad City",
        nameOfPS: "Bhudargad Police Station",
        addressOfPS: "Bhudargad, Dist Kolhapur",
        pinCode: "416209",
        addressMapLink: "https://yesji.in/XTWEOJ",
        areaOfPS: "Rural",
        mobile: "",
        telephone: "OTHERSTDCODE220033"
    },

    {
        id: 19,
        state: "Maharashtra",
        district: "Kolhapur",
        cityTaluka: "Gaganbawada",
        villageTown: "*Gaganbawada City",
        nameOfPS: "Gaganbawada",
        addressOfPS: "Gaganbawada Dist Kolhapur",
        pinCode: "416206",
        addressMapLink: "https://yesji.in/WMTQGY",
        areaOfPS: "Rural",
        mobile: "",
        telephone: "02326222033"
    },

    {
        id: 20,
        state: "Maharashtra",
        district: "Kolhapur",
        cityTaluka: "Chandgad",
        villageTown: "*Chandgad City",
        nameOfPS: "Chandgad Police Station",
        addressOfPS: "Near Chandgad Civil Hospital, Chandgad, Maharashtra",
        pinCode: "416509",
        addressMapLink: "https://yesji.in/F9TI8M",
        areaOfPS: "Rural",
        mobile: "",
        telephone: "02320224133"
    },

    {
        id: 21,
        state: "Maharashtra",
        district: "Kolhapur",
        cityTaluka: "Gadhinglaj",
        villageTown: "*Gadhinglaj (M Cl) City",
        nameOfPS: "Gadhinglaj Police Station",
        addressOfPS: "Gadhinglaj, Maharashtra",
        pinCode: "416502",
        addressMapLink: "https://yesji.in/V6ZK59",
        areaOfPS: "Rural",
        mobile: "",
        telephone: "02327222233"
    },

    {
        id: 22,
        state: "Maharashtra",
        district: "Kolhapur",
        cityTaluka: "Gadhinglaj",
        villageTown: "Nesari",
        nameOfPS: "Nesari Police Station",
        addressOfPS: "Nesari",
        pinCode: "416504",
        addressMapLink: "https://yesji.in/1FA9K4",
        areaOfPS: "Rural",
        mobile: "",
        telephone: "02327272133"
    },

    {
        id: 23,
        state: "Maharashtra",
        district: "Kolhapur",
        cityTaluka: "Hatkanangle",
        villageTown: "*Hatkanangale City",
        nameOfPS: "Hatkanangale Police Station",
        addressOfPS: "Railway St Rd, Hatkanangale, Maharashtra",
        pinCode: "416109",
        addressMapLink: "https://yesji.in/03YPF2",
        areaOfPS: "Rural",
        mobile: "",
        telephone: "02302483133"
    },

    {
        id: 24,
        state: "Maharashtra",
        district: "Kolhapur",
        cityTaluka: "Hatkanangle",
        villageTown: "Hupari (CT)",
        nameOfPS: "Hupari police Station",
        addressOfPS: "Beside ST Stand, Hupari, Maharashtra",
        pinCode: "OTHERPINCODE",
        addressMapLink: "https://yesji.in/ILPUNO",
        areaOfPS: "Rural",
        mobile: "",
        telephone: "02302450333"
    },

    {
        id: 25,
        state: "Maharashtra",
        district: "Kolhapur",
        cityTaluka: "Hatkanangle",
        villageTown: "Ichalkaranji (M Cl)",
        nameOfPS: "Shahapur Police Station, Ichalkaranji",
        addressOfPS: "Khanjire, Shahapur Rd, Industrial Estate, Ichalkaranji, Maharashtra",
        pinCode: "OTHERPINCODE",
        addressMapLink: "https://yesji.in/AM5LSU",
        areaOfPS: "Both Rural & Urban",
        mobile: "",
        telephone: "02302440533"
    },

    {
        id: 26,
        state: "Maharashtra",
        district: "Kolhapur",
        cityTaluka: "Hatkanangle",
        villageTown: "Ichalkaranji (M Cl)",
        nameOfPS: "Shivajinagar Police Station, Ichalkaranji",
        addressOfPS: "Ichalkaranji, Maharashtra",
        pinCode: "OTHERPINCODE",
        addressMapLink: "https://yesji.in/OBP7MS",
        areaOfPS: "Both Rural & Urban",
        mobile: "",
        telephone: "02302432000"
    }

];

let selectedPoliceStations = [];


/* ==========================================================
                    INITIALIZE POLICE STATIONS
========================================================== */

function initializePoliceStations(){

    loadPoliceStates();

    bindPoliceStationEvents();

    loadSavedPoliceStations();

}


/* ==========================================================
                    EVENTS
========================================================== */

function bindPoliceStationEvents(){

    const searchButton =
        document.getElementById("policeSearchBtn");

    if(searchButton){

        searchButton.onclick =
            searchPoliceStations;

    }

}


/* ==========================================================
                    LOAD STATES
========================================================== */
console.log("loadPoliceStates is running");
function loadPoliceStates(){

    console.log("LOADING POLICE STATES");

    const stateDropdown =
        document.getElementById("policeState");

    if(!stateDropdown){

        console.log("POLICE STATE DROPDOWN NOT FOUND");

        return;

    }

    stateDropdown.innerHTML = `

        <option value="">
            Select State
        </option>

        <option value="1">
            Maharashtra
        </option>

        <option value="2">
            Gujarat
        </option>

        <option value="3">
            Karnataka
        </option>

    `;

    console.log(
        "POLICE STATES ADDED:",
        stateDropdown.innerHTML
    );

}


/* ==========================================================
                    SEARCH POLICE STATIONS
========================================================== */

function searchPoliceStations(){

    const stateDropdown =
        document.getElementById("policeState");

    const stateId =
        stateDropdown.value;

    if(!stateId){

        showValidationPopup(
            "Please select a state first."
        );

        return;

    }

    renderPoliceStations();

}

/* ==========================================================
                    RENDER TABLE
========================================================== */

function renderPoliceStations(){

    const tableBody =
        document.getElementById(
            "policeTableBody"
        );


    tableBody.innerHTML = "";


    if(
        !policeStations ||
        policeStations.length === 0
    ){

        tableBody.innerHTML = `

            <tr class="police-empty-row">

                <td colspan="12">

                    No police stations found.

                </td>

            </tr>

        `;

        updatePoliceSelectedCount();

        return;

    }


    policeStations.forEach(
        function(station, index){

            const row =
                document.createElement("tr");


            row.dataset.stationId =
                station.id;


            /*
            ==================================================
            CHECK WHETHER ALREADY SELECTED
            ==================================================
            */

            const alreadySelected =
                selectedPoliceStations.some(
                    function(selected){

                        return String(selected.id) ===
                               String(station.id);

                    }
                );


            if(alreadySelected){

                row.classList.add(
                    "selected"
                );

            }


            row.innerHTML = `

                <td>
                    ${index + 1}
                </td>

                <td>
                    ${escapeHtml(
                        station.state || ""
                    )}
                </td>

                <td>
                    ${escapeHtml(
                        station.district || ""
                    )}
                </td>

                <td>
                    ${escapeHtml(
                        station.cityTaluka || ""
                    )}
                </td>

                <td>
                    ${escapeHtml(
                        station.villageTown || ""
                    )}
                </td>

                <td>
                    ${escapeHtml(
                        station.nameOfPS || ""
                    )}
                </td>

                <td>
                    ${escapeHtml(
                        station.addressOfPS || ""
                    )}
                </td>

                <td>
                    ${escapeHtml(
                        station.pinCode || ""
                    )}
                </td>

                <td>

                    ${
                        station.addressMapLink
                        ?
                        `
                        <a
                            href="${escapeAttribute(
                                station.addressMapLink
                            )}"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="police-map-link"
                            onclick="event.stopPropagation();">

                            View Map

                        </a>
                        `
                        :
                        ""
                    }

                </td>

                <td>
                    ${escapeHtml(
                        station.areaOfPS || ""
                    )}
                </td>

                <td>
                    ${escapeHtml(
                        station.mobile || ""
                    )}
                </td>

                <td>
                    ${escapeHtml(
                        station.telephone || ""
                    )}
                </td>

            `;


            /*
            ==================================================
            ROW CLICK
            ==================================================
            */

            row.addEventListener(
                "click",
                function(){

                    togglePoliceStation(
                        station,
                        row
                    );

                }
            );


            tableBody.appendChild(row);

        }
    );


    updatePoliceSelectedCount();

}


/* ==========================================================
                    SELECT / DESELECT
========================================================== */

function togglePoliceStation(
    station,
    row
){

    const index =
        selectedPoliceStations.findIndex(
            function(selected){

                return String(selected.id) ===
                       String(station.id);

            }
        );


    /*
    ==========================================================
                    DESELECT
    ==========================================================
    */

    if(index !== -1){

        selectedPoliceStations.splice(
            index,
            1
        );


        row.classList.remove(
            "selected"
        );

    }


    /*
    ==========================================================
                    SELECT
    ==========================================================
    */

    else{

        selectedPoliceStations.push({

            id: station.id

        });


        row.classList.add(
            "selected"
        );

    }


    updatePoliceSelectedCount();

}


/* ==========================================================
                    SELECTED COUNT
========================================================== */

function updatePoliceSelectedCount(){

    const count =
        selectedPoliceStations.length;


    const countElement =
        document.getElementById(
            "policeSelectedCount"
        );


    if(!countElement){

        return;

    }


    countElement.textContent =

        `${count} police station${
            count === 1 ? "" : "s"
        } selected`;

}


/* ==========================================================
                    LOAD SAVED POLICE STATIONS
========================================================== */

function loadSavedPoliceStations(){

    const saved =
        localStorage.getItem(
            "hospitalPoliceStations"
        );


    if(saved){

        try {

            const parsed =
                JSON.parse(saved);


            if(Array.isArray(parsed)){

                selectedPoliceStations =
                    parsed;

            }

        }

        catch(error){

            console.error(
                "Unable to load saved police stations:",
                error
            );


            selectedPoliceStations = [];

        }

    }


    updatePoliceSelectedCount();

}


/* ==========================================================
                    GET SELECTED POLICE STATION IDS
========================================================== */

function getSelectedPoliceStationIds(){

    return selectedPoliceStations.map(
        function(station){

            return station.id;

        }
    );

}


/* ==========================================================
                    HTML SAFETY
========================================================== */

function escapeHtml(value){

    return String(value)

        .replace(
            /&/g,
            "&amp;"
        )

        .replace(
            /</g,
            "&lt;"
        )

        .replace(
            />/g,
            "&gt;"
        )

        .replace(
            /"/g,
            "&quot;"
        )

        .replace(
            /'/g,
            "&#039;"
        );

}


function escapeAttribute(value){

    return String(value)

        .replace(
            /"/g,
            "&quot;"
        )

        .replace(
            /'/g,
            "&#039;"
        );

}

/* ==========================================================
                    FIRE BRIGADE
========================================================== */

let fireBrigades = [

    {
        id: 1,
        state: "Maharashtra",
        district: "Nagpur",
        taluka: "Nagpur",
        villageTown: "Nagpur City",
        nameOfFireBrigade: "Nagpur Fire Brigade",
        address: "Nagpur, Maharashtra",
        pinCode: "440001",
        addressMapLink: "https://maps.google.com",
        area: "Urban",
        mobile: "",
        telephone: "07122567890"
    },

    {
        id: 2,
        state: "Maharashtra",
        district: "Amravati",
        taluka: "Amravati",
        villageTown: "Amravati City",
        nameOfFireBrigade: "Amravati Fire Brigade",
        address: "Amravati, Maharashtra",
        pinCode: "444601",
        addressMapLink: "https://maps.google.com",
        area: "Urban",
        mobile: "",
        telephone: "07212234567"
    },

    {
        id: 3,
        state: "Maharashtra",
        district: "Mumbai City",
        taluka: "Mumbai City",
        villageTown: "Mumbai City",
        nameOfFireBrigade: "Mumbai Fire Brigade",
        address: "Mumbai, Maharashtra",
        pinCode: "400001",
        addressMapLink: "https://maps.google.com",
        area: "Urban",
        mobile: "",
        telephone: "02223085991"
    }

];


let selectedFireBrigades = [];


/* ==========================================================
                INITIALIZE FIRE BRIGADE
========================================================== */

function initializeFireBrigade(){

    console.log("Fire Brigade Section Loaded");

    loadFireBrigadeStates();

    bindFireBrigadeEvents();

    loadSavedFireBrigades();

}


/* ==========================================================
                    EVENTS
========================================================== */

function bindFireBrigadeEvents(){

    const searchButton =
        document.getElementById(
            "fireBrigadeSearchBtn"
        );


    if(searchButton){

        searchButton.onclick =
            searchFireBrigades;

    }


    const stateDropdown =
        document.getElementById(
            "fireBrigadeState"
        );


    if(stateDropdown){

        stateDropdown.addEventListener(
            "change",
            loadFireBrigadeDistricts
        );

    }


    const districtDropdown =
        document.getElementById(
            "fireBrigadeDistrict"
        );


    if(districtDropdown){

        districtDropdown.addEventListener(
            "change",
            loadFireBrigadeTalukas
        );

    }

}


/* ==========================================================
                    LOAD STATES
========================================================== */

function loadFireBrigadeStates(){

    console.log(
        "Loading Fire Brigade States"
    );


    const stateDropdown =
        document.getElementById(
            "fireBrigadeState"
        );


    if(!stateDropdown){

        console.log(
            "Fire Brigade State Dropdown Not Found"
        );

        return;

    }


    stateDropdown.innerHTML = `

        <option value="">
            Select State
        </option>

        <option value="1">
            Maharashtra
        </option>

        <option value="2">
            Gujarat
        </option>

        <option value="3">
            Karnataka
        </option>

    `;

}


/* ==========================================================
                LOAD DISTRICTS
========================================================== */

function loadFireBrigadeDistricts(){

    const stateDropdown =
        document.getElementById(
            "fireBrigadeState"
        );


    const districtDropdown =
        document.getElementById(
            "fireBrigadeDistrict"
        );


    const talukaDropdown =
        document.getElementById(
            "fireBrigadeTaluka"
        );


    if(!stateDropdown ||
       !districtDropdown ||
       !talukaDropdown){

        return;

    }


    const state =
        stateDropdown.options[
            stateDropdown.selectedIndex
        ].text;


    districtDropdown.innerHTML = `

        <option value="">
            Select District
        </option>

    `;


    talukaDropdown.innerHTML = `

        <option value="">
            Select Taluka
        </option>

    `;


    if(!stateDropdown.value){

        return;

    }


    /*
    ----------------------------------------------------------
        TEMPORARY DATA

        Backend will replace this later.
    ----------------------------------------------------------
    */

    const districts = [

        ...new Set(

            fireBrigades

                .filter(
                    brigade =>
                        brigade.state === state
                )

                .map(
                    brigade =>
                        brigade.district
                )

        )

    ];


    districts.forEach(
        function(district, index){

            const option =
                document.createElement("option");


            option.value =
                district;


            option.textContent =
                district;


            districtDropdown.appendChild(
                option
            );

        }
    );

}


/* ==========================================================
                    LOAD TALUKAS
========================================================== */

function loadFireBrigadeTalukas(){

    const stateDropdown =
        document.getElementById(
            "fireBrigadeState"
        );


    const districtDropdown =
        document.getElementById(
            "fireBrigadeDistrict"
        );


    const talukaDropdown =
        document.getElementById(
            "fireBrigadeTaluka"
        );


    if(!stateDropdown ||
       !districtDropdown ||
       !talukaDropdown){

        return;

    }


    talukaDropdown.innerHTML = `

        <option value="">
            Select Taluka
        </option>

    `;


    if(!districtDropdown.value){

        return;

    }


    const state =
        stateDropdown.options[
            stateDropdown.selectedIndex
        ].text;


    const district =
        districtDropdown.value;


    const talukas = [

        ...new Set(

            fireBrigades

                .filter(
                    brigade =>

                        brigade.state === state &&

                        brigade.district === district
                )

                .map(
                    brigade =>
                        brigade.taluka
                )

        )

    ];


    talukas.forEach(
        function(taluka){

            const option =
                document.createElement("option");


            option.value =
                taluka;


            option.textContent =
                taluka;


            talukaDropdown.appendChild(
                option
            );

        }
    );

}


/* ==========================================================
                    SEARCH FIRE BRIGADES
========================================================== */

/* ==========================================================
                    SEARCH FIRE BRIGADES
========================================================== */

function searchFireBrigades(){

    const stateDropdown =
        document.getElementById(
            "fireBrigadeState"
        );


    const districtDropdown =
        document.getElementById(
            "fireBrigadeDistrict"
        );


    const talukaDropdown =
        document.getElementById(
            "fireBrigadeTaluka"
        );


    if(!stateDropdown.value){

        showValidationPopup(
            "Please select a state first."
        );

        return;

    }


    if(!districtDropdown.value){

        showValidationPopup(
            "Please select a district first."
        );

        return;

    }


    if(!talukaDropdown.value){

        showValidationPopup(
            "Please select a taluka first."
        );

        return;

    }


    renderFireBrigades();

}


/* ==========================================================
                    RENDER TABLE
========================================================== */

function renderFireBrigades(){

    const tableBody =
        document.getElementById(
            "fireBrigadeTableBody"
        );


    if(!tableBody){

        console.log(
            "Fire Brigade Table Body Not Found"
        );

        return;

    }


    tableBody.innerHTML = "";


    const stateDropdown =
        document.getElementById(
            "fireBrigadeState"
        );


    const districtDropdown =
        document.getElementById(
            "fireBrigadeDistrict"
        );


    const talukaDropdown =
        document.getElementById(
            "fireBrigadeTaluka"
        );


    const state =
        stateDropdown.options[
            stateDropdown.selectedIndex
        ].text;


    const district =
        districtDropdown.value;


    const taluka =
        talukaDropdown.value;


    const filteredBrigades =
        fireBrigades.filter(

            function(brigade){

                return (

                    brigade.state === state &&

                    brigade.district === district &&

                    brigade.taluka === taluka

                );

            }

        );


    if(filteredBrigades.length === 0){

        tableBody.innerHTML = `

            <tr class="fire-brigade-empty-row">

                <td colspan="12">

                    No fire brigade stations found.

                </td>

            </tr>

        `;


        updateFireBrigadeSelectedCount();

        return;

    }


    filteredBrigades.forEach(

        function(brigade, index){

            const row =
                document.createElement("tr");


            row.dataset.brigadeId =
                brigade.id;


            const alreadySelected =
                selectedFireBrigades.some(

                    function(selected){

                        return String(selected.id) ===
                               String(brigade.id);

                    }

                );


            if(alreadySelected){

                row.classList.add(
                    "selected"
                );

            }


            row.innerHTML = `

                <td>
                    ${index + 1}
                </td>

                <td>
                    ${escapeHtml(
                        brigade.state || ""
                    )}
                </td>

                <td>
                    ${escapeHtml(
                        brigade.district || ""
                    )}
                </td>

                <td>
                    ${escapeHtml(
                        brigade.taluka || ""
                    )}
                </td>

                <td>
                    ${escapeHtml(
                        brigade.villageTown || ""
                    )}
                </td>

                <td>
                    ${escapeHtml(
                        brigade.nameOfFireBrigade || ""
                    )}
                </td>

                <td>
                    ${escapeHtml(
                        brigade.address || ""
                    )}
                </td>

                <td>
                    ${escapeHtml(
                        brigade.pinCode || ""
                    )}
                </td>

                <td>

                    ${
                        brigade.addressMapLink
                        ?
                        `
                        <a
                            href="${escapeAttribute(
                                brigade.addressMapLink
                            )}"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="fire-brigade-map-link"
                            onclick="event.stopPropagation();">

                            View Map

                        </a>
                        `
                        :
                        ""
                    }

                </td>

                <td>
                    ${escapeHtml(
                        brigade.area || ""
                    )}
                </td>

                <td>
                    ${escapeHtml(
                        brigade.mobile || ""
                    )}
                </td>

                <td>
                    ${escapeHtml(
                        brigade.telephone || ""
                    )}
                </td>

            `;


            row.addEventListener(
                "click",
                function(){

                    toggleFireBrigade(
                        brigade,
                        row
                    );

                }
            );


            tableBody.appendChild(row);

        }

    );


    updateFireBrigadeSelectedCount();

}


/* ==========================================================
                SELECT / DESELECT
========================================================== */

function toggleFireBrigade(
    brigade,
    row
){

    const index =
        selectedFireBrigades.findIndex(

            function(selected){

                return String(selected.id) ===
                       String(brigade.id);

            }

        );


    if(index !== -1){

        selectedFireBrigades.splice(
            index,
            1
        );


        row.classList.remove(
            "selected"
        );

    }

    else{

        selectedFireBrigades.push({

            id: brigade.id

        });


        row.classList.add(
            "selected"
        );

    }


    updateFireBrigadeSelectedCount();

}


/* ==========================================================
                SELECTED COUNT
========================================================== */

function updateFireBrigadeSelectedCount(){

    const count =
        selectedFireBrigades.length;


    const countElement =
        document.getElementById(
            "fireBrigadeSelectedCount"
        );


    if(!countElement){

        return;

    }


    countElement.textContent =

        `${count} fire brigade station${
            count === 1 ? "" : "s"
        } selected`;

}


/* ==========================================================
                LOAD SAVED FIRE BRIGADES
========================================================== */

function loadSavedFireBrigades(){

    const saved =
        localStorage.getItem(
            "hospitalFireBrigades"
        );


    if(saved){

        try{

            const parsed =
                JSON.parse(saved);


            if(Array.isArray(parsed)){

                selectedFireBrigades =
                    parsed;

            }

        }

        catch(error){

            console.error(
                "Unable to load saved fire brigades:",
                error
            );


            selectedFireBrigades = [];

        }

    }


    updateFireBrigadeSelectedCount();

}


/* ==========================================================
                GET SELECTED FIRE BRIGADE IDS
========================================================== */

function getSelectedFireBrigadeIds(){

    return selectedFireBrigades.map(

        function(brigade){

            return brigade.id;

        }

    );

}

/* ==========================================================
                    HOSPITAL EMERGENCY
========================================================== */

let emergencyData = JSON.parse(

    localStorage.getItem(
        "hospitalEmergency"
    )

) || {

    ambulance: "",

    hospitalEmergencyDesk: "",

    reception: "",

    bloodBank: "",

    icu: "",

    pharmacy: "",

    police: "",

    fireBrigade: "",

    womenHelpline: "",

    childHelpline: "",

    disasterManagement: ""

};


/* ==========================================================
                    INITIALIZE
========================================================== */

function initializeEmergency(){

    showPopup();

    bindEmergencyEvents();

    loadEmergency();

}


/* ==========================================================
                    EVENTS
========================================================== */

function bindEmergencyEvents(){

    const popupOkBtn =
        document.getElementById(
            "popupOkBtn"
        );


    const emergencyForm =
        document.getElementById(
            "emergencyForm"
        );


    if(popupOkBtn){

        popupOkBtn.onclick =
            closePopup;

    }


    if(emergencyForm){

        emergencyForm.onsubmit =
            saveEmergency;

    }

}


/* ==========================================================
                    POPUP
========================================================== */

function showPopup(){

    const popup =
        document.getElementById(
            "emergencyPopup"
        );


    const form =
        document.getElementById(
            "emergencyForm"
        );


    if(popup){

        popup.style.display =
            "flex";

    }


    if(form){

        form.style.display =
            "none";

    }

}


function closePopup(){

    const popup =
        document.getElementById(
            "emergencyPopup"
        );


    const form =
        document.getElementById(
            "emergencyForm"
        );


    if(popup){

        popup.style.display =
            "none";

    }


    if(form){

        form.style.display =
            "block";

    }

}


/* ==========================================================
                    LOAD EMERGENCY
========================================================== */

function loadEmergency(){

    const fields = {

        ambulance:
            emergencyData.ambulance,

        hospitalEmergencyDesk:
            emergencyData.hospitalEmergencyDesk,

        reception:
            emergencyData.reception,

        bloodBank:
            emergencyData.bloodBank,

        icu:
            emergencyData.icu,

        pharmacy:
            emergencyData.pharmacy,

        police:
            emergencyData.police,

        fireBrigade:
            emergencyData.fireBrigade,

        womenHelpline:
            emergencyData.womenHelpline,

        childHelpline:
            emergencyData.childHelpline,

        disasterManagement:
            emergencyData.disasterManagement

    };


    Object.keys(fields).forEach(
        function(id){

            const element =
                document.getElementById(id);


            if(element){

                element.value =
                    fields[id] || "";

            }

        }
    );

}


/* ==========================================================
                    BUILD EMERGENCY DATA
========================================================== */

function buildEmergencyData(){

    const allEmergencyData = {

        ambulance:
            document.getElementById(
                "ambulance"
            ).value.trim(),

        hospitalEmergencyDesk:
            document.getElementById(
                "hospitalEmergencyDesk"
            ).value.trim(),

        reception:
            document.getElementById(
                "reception"
            ).value.trim(),

        bloodBank:
            document.getElementById(
                "bloodBank"
            ).value.trim(),

        icu:
            document.getElementById(
                "icu"
            ).value.trim(),

        pharmacy:
            document.getElementById(
                "pharmacy"
            ).value.trim(),

        police:
            document.getElementById(
                "police"
            ).value.trim(),

        fireBrigade:
            document.getElementById(
                "fireBrigade"
            ).value.trim(),

        womenHelpline:
            document.getElementById(
                "womenHelpline"
            ).value.trim(),

        childHelpline:
            document.getElementById(
                "childHelpline"
            ).value.trim(),

        disasterManagement:
            document.getElementById(
                "disasterManagement"
            ).value.trim()

    };


    /*
    ==========================================================
                    REMOVE EMPTY FIELDS
    ==========================================================
    */

    const cleanedData = {};


    Object.keys(allEmergencyData).forEach(
        function(key){

            if(
                allEmergencyData[key] !== ""
            ){

                cleanedData[key] =
                    allEmergencyData[key];

            }

        }
    );


    return cleanedData;

}


/* ==========================================================
                    MAIN SAVE
========================================================== */

async function saveEmergency(e){

    e.preventDefault();


    /*
    ==========================================================
                    EMERGENCY DATA
    ==========================================================
    */

    emergencyData =
        buildEmergencyData();


    /*
    ==========================================================
                    POLICE STATION IDS
    ==========================================================
    */

    const policeStationIds =
        getSelectedPoliceStationIds();


    /*
    ==========================================================
                    FINAL PAYLOAD
    ==========================================================
    */

    const hospitalAdminPayload = {

        emergency:
            emergencyData,

        policeStationIds:
            policeStationIds

    };


    /*
    ==========================================================
                    TEMPORARY LOCAL STORAGE
    ==========================================================
    */

    localStorage.setItem(

        "hospitalEmergency",

        JSON.stringify(
            emergencyData
        )

    );


    localStorage.setItem(

        "hospitalPoliceStations",

        JSON.stringify(
            selectedPoliceStations
        )

    );


    /*
    ==========================================================
                    DEBUG
    ==========================================================
    */

    console.log(
        "Hospital Admin Payload:",
        hospitalAdminPayload
    );


    /*
    ==========================================================
                    BACKEND
    ==========================================================

    Replace the localStorage/debug section above with:

    const response = await fetch(
        "/api/hospital-admin",
        {
            method: "POST",

            headers: {
                "Content-Type":
                    "application/json"
            },

            body: JSON.stringify(
                hospitalAdminPayload
            )
        }
    );

    if(!response.ok){

        throw new Error(
            "Unable to save hospital admin data"
        );

    }

    ==========================================================
    */


    showSuccessModal([

        "Hospital emergency and police station information saved successfully."

    ]);

}


/* ==========================================================
                    INITIALIZE EVERYTHING
========================================================== */


