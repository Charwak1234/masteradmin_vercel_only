/* ==========================================================
            HOSPITAL MANAGEMENT DASHBOARD
            MAIN DASHBOARD JAVASCRIPT
========================================================== */


/* ==========================================================
                    VARIABLES
========================================================== */

const hmContent =
    document.getElementById("hmContent");

const scheduleMenuButton =
    document.getElementById("scheduleMenuButton");

const scheduleSubmenu =
    document.getElementById("scheduleSubmenu");

const pageTitle =
    document.getElementById("pageTitle");

const pageDescription =
    document.getElementById("pageDescription");

const pageKicker =
    document.getElementById("pageKicker");

const loggedInDoctorChoiceId = "DEMO-DOCTOR-CHOICE-ID";


/* ==========================================================
                    SECTION INFORMATION
========================================================== */

const sectionInformation = {

    appointments: {

        title: "Appointments",

        kicker: "DOCTOR DASHBOARD",

        description:
            "View and manage appointments received from patients."

    },


    "weekly-timings": {

        title: "Weekly Timings",

        kicker: "SCHEDULE MANAGEMENT",

        description:
            "Manage your recurring OPD timings for registered hospitals."

    },


    "leave-records": {

        title: "Leave Records",

        kicker: "SCHEDULE MANAGEMENT",

        description:
            "Manage temporary date-specific OPD leave and exceptions."

    },


    "special-occurrence": {

        title: "Special Occurrence",

        kicker: "SCHEDULE MANAGEMENT",

        description:
            "Manage one-time special hospital visits and OPD occurrences."

    },

    "allotted-to": {

        title: "Allotted To",

        kicker: "SCHEDULE MANAGEMENT",
        
        description:
        "Manage which hospital receptionists and staff can access your schedule."
    },

    "opd-fees": {

        title: "OPD Fees",

        kicker: "OPD FEES MANAGEMENT",  

        description:
            "Manage your OPD fees for different hospitals and services."

    },

    "mr-schedule": {

        title: "MR Schedule",

        kicker: "MR SCHEDULE MANAGEMENT",

        description:
            "Manage your schedule for Medical Representatives (MRs) and their visits."

    },


    /* ======================================================
                    DOCTOR PROFILE
    ======================================================= */

    "doctor-profile": {

        title: "My Profile",

        kicker: "DOCTOR PROFILE",

        description:
            "View your personal, professional and qualification information."

    }

};


/* ==========================================================
                    LOAD DEFAULT SECTION
========================================================== */

// document.addEventListener(
//     "DOMContentLoaded",
//     function(){

//         updateCurrentDate();

//         loadSection("appointments");

//     }
// );

document.addEventListener(
    "DOMContentLoaded",
    function(){

        console.log("DASHBOARD JS LOADED");

        updateCurrentDate();

        console.log("Loading appointments...");

        loadSection("appointments");

    }
);

/* ==========================================================
                    LOAD SECTION
========================================================== */

function loadSection(section){

    const information =
        sectionInformation[section];


    if(!information){

        console.error(
            "Section information not found:",
            section
        );

        return;

    }


    /* ======================================================
                        UPDATE HEADER
    ======================================================= */

    pageTitle.innerText =
        information.title;


    pageKicker.innerText =
        information.kicker;


    pageDescription.innerText =
        information.description;


    /* ======================================================
                        LOADING STATE
    ======================================================= */

    hmContent.innerHTML = `

        <div class="hm-section-loader">

            <div class="hm-loader-spinner"></div>

            <span>
                Loading ${information.title}...
            </span>

        </div>

    `;


    /* ======================================================
                        FETCH SECTION
    ======================================================= */

    fetch(
        "sections/" + section + ".php"
    )

    .then(response => {

        if(!response.ok){

            throw new Error(
                "Unable to load section."
            );

        }

        return response.text();

    })

    .then(html => {

        hmContent.innerHTML = html;


        /* ================================================
                    UPDATE ACTIVE NAVIGATION
        ================================================= */

        setActiveNavigation(section);


        /* ================================================
                    INITIALIZE SECTION
        ================================================= */

        initializeSection(section);

    })

    .catch(error => {

        console.error(
            "Section loading error:",
            error
        );


        hmContent.innerHTML = `

            <div class="hm-card hm-error-card">

                <div class="hm-error-icon">

                    <i class="fa-solid fa-triangle-exclamation"></i>

                </div>

                <h2>
                    Unable to load this section
                </h2>

                <p>
                    Please try again.
                </p>

                <button
                    type="button"
                    class="hm-button hm-button-primary"
                    onclick="loadSection('${section}')"
                >

                    Try Again

                </button>

            </div>

        `;

    });

}


/* ==========================================================
                    ACTIVE NAVIGATION
========================================================== */

function setActiveNavigation(section){

    document
        .querySelectorAll(".hm-nav-item")
        .forEach(item => {

            item.classList.remove("active");

        });


    document
        .querySelectorAll(".hm-submenu-item")
        .forEach(item => {

            item.classList.remove("active");

        });


    if(section === "appointments"){

        const appointments =
            document.querySelector(
                '[data-section="appointments"]'
            );

        if(appointments){

            appointments.classList.add("active");

        }

    }

    else{

        const submenuItem =
            document.querySelector(
                `.hm-submenu-item[data-section="${section}"]`
            );

        if(submenuItem){

            submenuItem.classList.add("active");

        }


        scheduleMenuButton.classList.add("open");

        scheduleSubmenu.classList.add("show");

    }

}


/* ==========================================================
                    SCHEDULE MENU
========================================================== */

scheduleMenuButton.addEventListener(
    "click",
    function(){

        const isOpen =
            scheduleSubmenu.classList.contains("show");


        if(isOpen){

            scheduleSubmenu.classList.remove("show");

            scheduleMenuButton.classList.remove("open");

        }

        else{

            scheduleSubmenu.classList.add("show");

            scheduleMenuButton.classList.add("open");

        }

    }
);


/* ==========================================================
                    NAVIGATION CLICKS
========================================================== */

document.addEventListener(
    "click",
    function(event){

        const navItem =
            event.target.closest(
                "[data-section]"
            );


        if(!navItem){

            return;

        }


        const section =
            navItem.dataset.section;


        if(section){

            loadSection(section);

        }

    }
);


/* ==========================================================
                    INITIALIZE SECTION
========================================================== */



function initializeSection(section){


    if(
        section === "appointments" &&
        typeof initializeAppointments === "function"
    ){
        initializeAppointments();
    }


    /*
    ======================================================
                    DOCTOR PROFILE
    ======================================================
    */

    if(
        section === "doctor-profile" &&
        typeof initDoctorProfile === "function"
    ){

        initDoctorProfile();

    }


    /*
    ======================================================
                    WEEKLY TIMINGS
    ======================================================
    */

    if(
        section === "weekly-timings" &&
        typeof initWeeklyTimings === "function"
    ){

        initWeeklyTimings();

    }


    /*
    ======================================================
                    LEAVE RECORDS
    ======================================================
    */

  if(
    section === "leave-records" &&
    typeof initializeLeaveRecords === "function"
){

    initializeLeaveRecords();

}


    /*
    ======================================================
                SPECIAL OCCURRENCE
    ======================================================
    */

        if(
            section === "special-occurrence" &&
            typeof initializeSpecialOccurrence === "function"
        ){

            initializeSpecialOccurrence();

        }
        /*
    ======================================================
                Allotted To
    ======================================================
    */

        if(
        section === "allotted-to" &&
        typeof initializeAllottedTo === "function"
    ){
        initializeAllottedTo();
    }
    /*
    ======================================================
                Opd Fees
    ======================================================
    */

    if(
        section === "opd-fees" &&
        typeof initializeOpdFees === "function"
    ){
        initializeOpdFees();

    }
    /*
    ======================================================
                MR Schedule
    ======================================================
    */

    if(
        section === "mr-schedule" &&
        typeof initializeMrSchedule === "function"
    ){
        initializeMrSchedule();
    }

}

/* ==========================================================
                    CURRENT DATE
========================================================== */

function updateCurrentDate(){

    const dateElement =
        document.getElementById(
            "currentDate"
        );


    if(!dateElement){

        return;

    }


    const now =
        new Date();


    dateElement.innerText =
        now.toLocaleDateString(
            "en-IN",
            {
                day:"2-digit",
                month:"short",
                year:"numeric"
            }
        );

}


/* ==========================================================
                    LOGOUT
========================================================== */

const logoutButton =
    document.getElementById(
        "logoutButton"
    );
    


if(logoutButton){

    logoutButton.addEventListener(
        "click",
        function(){

            const confirmed =
                confirm(
                    "Are you sure you want to logout?"
                );


            if(!confirmed){

                return;

            }


            /*
            BACKEND:

            Replace this with backend logout endpoint.

            Example:

            fetch("/api/auth/logout", {
                method:"POST"
            })
            */

            window.location.href =
                "../index.php";

        }
    );

}

/* ==========================================================
                    DOCTOR PROFILE BUTTON
========================================================== */

const doctorProfileButton =
    document.getElementById(
        "doctorProfileButton"
    );


if(doctorProfileButton){

    doctorProfileButton.addEventListener(
        "click",
        function(){

            loadSection("doctor-profile");

        }
    );

}
/* ==========================================================
            SIDEBAR DOCTOR PROFILE
========================================================== */

const sidebarDoctorProfileButton =
    document.getElementById(
        "sidebarDoctorProfileButton"
    );


if(sidebarDoctorProfileButton){

    sidebarDoctorProfileButton.addEventListener(
        "click",
        function(){

            loadSection("doctor-profile");

        }
    );

}