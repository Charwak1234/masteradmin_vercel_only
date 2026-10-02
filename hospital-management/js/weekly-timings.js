/* ==========================================================
   WEEKLY TIMINGS
   Hospital Management
========================================================== */


/* ==========================================================
   CONFIGURATION
========================================================== */

/*
    BACKEND DEVELOPER:

    Replace these URLs with the real APIs.

    GET:
        /api/hospital-management/my-hospitals

    GET:
        /api/hospital-management/opd-schedules

    POST:
        /api/hospital-management/opd-schedules

    PUT:
        /api/hospital-management/opd-schedules/{id}

    DELETE:
        /api/hospital-management/opd-schedules/{id}
*/

const WEEKLY_TIMINGS_API = {

    hospitals:
        "/api/hospital-management/my-hospitals",

    schedules:
        "/api/hospital-management/opd-schedules"

};


/* ==========================================================
   DAYS
========================================================== */

const WT_DAYS = [

    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday"

];


/* ==========================================================
   DESCRIPTION OPTIONS
========================================================== */

const WT_DESCRIPTIONS = [

    "Anyone Patient",
    "Fresher Patient",
    "Routine Patient",
    "Patient Test Report",
    "Informal Consultant",
    "Medical Representative (MR)"

];


/* ==========================================================
   SLOT OPTIONS
========================================================== */

const WT_SLOT_NUMBERS = [

    1,
    2,
    3,
    4

];


/* ==========================================================
   DEMO HOSPITALS
   REMOVE WHEN BACKEND IS CONNECTED
========================================================== */

const WT_DEMO_HOSPITALS = [

    {
        id: "H001",
        name: "City Care Hospital"
    },

    {
        id: "H002",
        name: "Shree Multispeciality Hospital"
    },

    {
        id: "H003",
        name: "Lifeline Medical Centre"
    },

    {
        id: "H004",
        name: "Sunrise Hospital"
    }

];


/* ==========================================================
   DEMO SAVED SCHEDULES
   REMOVE WHEN BACKEND IS CONNECTED
========================================================== */

let wtSavedSchedules = [

    /*
    {
        id: "SCH001",

        hospital_id: "H001",

        opd_booking_from: "09:00",

        opd_booking_to: "13:00",

        days: [

            {
                day: "Monday",

                day_off: false,

                slots: [

                    {
                        id: "SL001",
                        slot: 1,
                        from: "09:00",
                        to: "10:00",
                        description: "Anyone Patient"
                    },

                    {
                        id: "SL002",
                        slot: 2,
                        from: "10:30",
                        to: "11:30",
                        description: "Routine Patient"
                    }

                ]

            },

            {
                day: "Sunday",

                day_off: true,

                slots: []

            }

        ]

    }
    */

];


/* ==========================================================
   CURRENT STATE
========================================================== */

let wtCurrentSchedule = null;

let wtEditingScheduleId = null;

let wtEditingSlotId = null;

let wtEditingDay = null;

let wtInitialized = false;


/*
    OPD BOOKING SETTINGS

    opd_booking_mode:
        "timed"     = normal From / To timing
        "24_hours"  = OPD available for 24 hours

    patient_arrival_mode:
        "advance"   = patient should arrive X minutes before
        "right_time" = patient should arrive at the exact time
*/

let wtOpdBookingMode = "timed";

let wtPatientArrivalMode = "advance";

let wtPatientArrivalBeforeMinutes = 0;


/* ==========================================================
   INITIALIZE
========================================================== */

// function initWeeklyTimings() {

//     if (wtInitialized) {

//         renderSavedSchedules();

//         return;

//     }

//     wtInitialized = true;

//     populateDays();

//     populateSlots();

//     populateDescriptions();

//     loadHospitals();

//     bindWeeklyTimingEvents();

//     renderSavedSchedules();

// }
function initWeeklyTimings() {

    console.log("WEEKLY TIMINGS INITIALIZED");

    if (wtInitialized) {

        renderSavedSchedules();

        return;

    }

    wtInitialized = true;

    populateDays();

    populateSlots();

    populateDescriptions();

    loadWeeklyTimingHospitals();

    bindWeeklyTimingEvents();

    renderSavedSchedules();

}

/* ==========================================================
   POPULATE DAYS
========================================================== */

function populateDays() {

    const select =
        document.getElementById(
            "wtDaySelect"
        );

    if (!select) {

        return;

    }

    select.innerHTML = `
        <option value="">
            Select Day
        </option>
    `;

    WT_DAYS.forEach(day => {

        const option =
            document.createElement("option");

        option.value = day;

        option.textContent = day;

        select.appendChild(option);

    });

}


/* ==========================================================
   POPULATE SLOTS
========================================================== */

function populateSlots() {

    const select =
        document.getElementById(
            "wtSlotSelect"
        );

    if (!select) {

        return;

    }

    select.innerHTML = `
        <option value="">
            Select Shift
        </option>
    `;

    WT_SLOT_NUMBERS.forEach(slotNumber => {

        const option =
            document.createElement("option");

        option.value =
            String(slotNumber);

        option.textContent =
            `Shift ${slotNumber}`;

        select.appendChild(option);

    });

}


/* ==========================================================
   POPULATE DESCRIPTIONS
========================================================== */

function populateDescriptions() {

    const select =
        document.getElementById(
            "wtDescriptionSelect"
        );

    if (!select) {

        return;

    }

    select.innerHTML = `
        <option value="">
            Select Description
        </option>
    `;

    WT_DESCRIPTIONS.forEach(description => {

        const option =
            document.createElement("option");

        option.value = description;

        option.textContent = description;

        select.appendChild(option);

    });

}


/* ==========================================================
   LOAD HOSPITALS
========================================================== */

// async function loadHospitals() {

//     const select =
//         document.getElementById(
//             "wtHospitalSelect"
//         );

//     if (!select) {

//         return;

//     }

//     /*
//         BACKEND READY:

//         Uncomment the API code when backend is available.
//     */

//     /*
//     try {

//         const response =
//             await fetch(
//                 WEEKLY_TIMINGS_API.hospitals
//             );

//         if (!response.ok) {

//             throw new Error(
//                 "Hospital API failed"
//             );

//         }

//         const result =
//             await response.json();

//         const hospitals =
//             result.data ||
//             result.hospitals ||
//             [];

//         renderHospitalOptions(
//             hospitals
//         );

//         return;

//     } catch (error) {

//         console.error(error);

//     }
//     */


//     // Temporary frontend demo data

//     renderHospitalOptions(
//         WT_DEMO_HOSPITALS
//     );

// }



/* ==========================================================
   LOAD HOSPITALS
========================================================== */

// async function loadHospitals() {

//     const select =
//         document.getElementById(
//             "wtHospitalSelect"
//         );

//     if (!select) {

//         return;

//     }


//     /* ======================================================
//        FRONTEND DEMO DATA
       
//        This is used while backend API is not connected.
//        Backend developer can enable API section later.
//     ====================================================== */

//     renderHospitalOptions(
//         WT_DEMO_HOSPITALS
//     );


//     /* ======================================================
//        BACKEND API
       
//        Uncomment this section when backend is ready.
//     ====================================================== */

//     /*
//     try {

//         const response =
//             await fetch(
//                 WEEKLY_TIMINGS_API.hospitals
//             );

//         if (!response.ok) {

//             throw new Error(
//                 "Hospital API failed"
//             );

//         }

//         const result =
//             await response.json();

//         const hospitals =
//             Array.isArray(result)
//                 ? result
//                 : (
//                     result.data ||
//                     result.hospitals ||
//                     []
//                 );

//         if (hospitals.length > 0) {

//             renderHospitalOptions(
//                 hospitals
//             );

//         }

//     } catch (error) {

//         console.error(
//             "Unable to load hospitals from backend:",
//             error
//         );

//         // Keep demo hospitals visible
//         renderHospitalOptions(
//             WT_DEMO_HOSPITALS
//         );

//     }
//     */

// }



/* ==========================================================
   LOAD HOSPITALS
========================================================== */
/* ==========================================================
   LOAD HOSPITALS
   WEEKLY TIMINGS ONLY
========================================================== */

function loadWeeklyTimingHospitals() {

    console.log(
        "WEEKLY TIMINGS: loading hospitals"
    );

    const select =
        document.getElementById(
            "wtHospitalSelect"
        );

    if (!select) {

        console.error(
            "WEEKLY TIMINGS: #wtHospitalSelect NOT FOUND"
        );

        return;

    }

    /*
     * FRONTEND DEMO DATA
     *
     * Backend developer can connect the API later.
     */

    renderWeeklyTimingHospitalOptions(
        WT_DEMO_HOSPITALS
    );

}

/* ==========================================================
   RENDER HOSPITAL OPTIONS
========================================================== */

// function renderHospitalOptions(hospitals) {

//     const select =
//         document.getElementById(
//             "wtHospitalSelect"
//         );

//     if (!select) {

//         return;

//     }

//     select.innerHTML = `
//         <option value="">
//             Select Hospital
//         </option>
//     `;

//     hospitals.forEach(hospital => {

//         const option =
//             document.createElement("option");

//         option.value =
//             hospital.id ||
//             hospital.hospital_id;

//         option.textContent =
//             hospital.name ||
//             hospital.hospital_name;

//         select.appendChild(option);

//     });

// }


/* ==========================================================
   RENDER HOSPITAL OPTIONS
========================================================== */

/* ==========================================================
   RENDER HOSPITAL OPTIONS
========================================================== */

/* ==========================================================
   RENDER HOSPITAL OPTIONS
   WEEKLY TIMINGS ONLY
========================================================== */

function renderWeeklyTimingHospitalOptions(hospitals) {

    const select =
        document.getElementById(
            "wtHospitalSelect"
        );

    if (!select) {

        console.error(
            "WEEKLY TIMINGS: hospital dropdown not found"
        );

        return;

    }

    select.innerHTML = `
        <option value="">
            Select Hospital
        </option>
    `;

    hospitals.forEach(hospital => {

        const hospitalId =
            hospital.id ||
            hospital.hospital_id ||
            "";

        const hospitalName =
            hospital.name ||
            hospital.hospital_name ||
            "Hospital";

        if (!hospitalId) {

            return;

        }

        const option =
            document.createElement("option");

        option.value =
            hospitalId;

        option.textContent =
            hospitalName;

        select.appendChild(option);

    });

    console.log(
        "WEEKLY TIMINGS: hospitals loaded:",
        select.options.length
    );

}


/* ==========================================================
   EVENT BINDING
========================================================== */

function bindWeeklyTimingEvents() {

    const createButton =
        document.getElementById(
            "wtCreateScheduleButton"
        );

    const addButton =
        document.getElementById(
            "wtAddSlotButton"
        );

    const saveButton =
        document.getElementById(
            "wtSaveScheduleButton"
        );

    const backButton =
        document.getElementById(
            "wtBackToSetupButton"
        );

    const cancelButton =
        document.getElementById(
            "wtCancelBuilderButton"
        );

    const dayOff =
        document.getElementById(
            "wtDayOff"
        );

    const daySelect =
        document.getElementById(
            "wtDaySelect"
        );

    const modalClose =
        document.getElementById(
            "wtViewModalClose"
        );

    const hours24Button =
    document.getElementById(
        "wt24HoursButton"
    );

    const rightTimeButton =
    document.getElementById(
        "wtRightTimeButton"
    );

    const advanceMinutesInput =
    document.getElementById(
        "wtAdvanceMinutes"
    );

    const slotFromInput =
        document.getElementById(
            "wtSlotFrom"
        );

    const slotToInput =
        document.getElementById(
            "wtSlotTo"
        );
    const patientCountInput =
    document.getElementById(
        "wtPatientCount"
    );






    if (createButton) {

        createButton.addEventListener(
            "click",
            createSchedule
        );

    }


    if (addButton) {

        addButton.addEventListener(
            "click",
            handleAddSlotButton
        );

    }


    if (saveButton) {

        saveButton.addEventListener(
            "click",
            saveSchedule
        );

    }


    if (backButton) {

        backButton.addEventListener(
            "click",
            backToSetup
        );

    }


    if (cancelButton) {

        cancelButton.addEventListener(
            "click",
            cancelBuilder
        );

    }


    if (dayOff) {

        dayOff.addEventListener(
            "change",
            toggleDayOffMode
        );

    }


    if (daySelect) {

        daySelect.addEventListener(
            "change",
            updateSlotLimitMessage
        );

    }


    if (modalClose) {

        modalClose.addEventListener(
            "click",
            closeViewModal
        );

    }

    if (hours24Button) {

        hours24Button.addEventListener(
            "click",
            toggle24HoursMode
        );

    }


    if (rightTimeButton) {

        rightTimeButton.addEventListener(
            "click",
            toggleRightTimeMode
        );

    }


    if (advanceMinutesInput) {

        advanceMinutesInput.addEventListener(
            "input",
            handleAdvanceMinutesInput
        );

    }

    if (slotFromInput) {

        slotFromInput.addEventListener(
            "input",
            updatePatientDurationPreview
        );

    }


    if (slotToInput) {

        slotToInput.addEventListener(
            "input",
            updatePatientDurationPreview
        );

    }


    if (patientCountInput) {

        patientCountInput.addEventListener(
            "input",
            updatePatientDurationPreview
        );

    }

}


/* ==========================================================
   TOGGLE 24 HOURS MODE
========================================================== */

function toggle24HoursMode() {

    const button =
        document.getElementById(
            "wt24HoursButton"
        );

    const from =
        document.getElementById(
            "wtOpdFrom"
        );

    const to =
        document.getElementById(
            "wtOpdTo"
        );


    if (
        !button ||
        !from ||
        !to
    ) {

        return;

    }


    if (
        wtOpdBookingMode ===
        "24_hours"
    ) {

        /*
            Switch back to normal
            From / To timing.
        */

        wtOpdBookingMode =
            "timed";


        button.classList.remove(
            "active"
        );


        button.innerHTML = `
            <i class="fa-regular fa-clock"></i>
            24 Hrs
        `;


        from.disabled =
            false;

        to.disabled =
            false;


    } else {

        /*
            Enable 24-hour OPD.

            From / To are no longer
            required.
        */

        wtOpdBookingMode =
            "24_hours";


        from.value =
            "";

        to.value =
            "";


        from.disabled =
            true;

        to.disabled =
            true;


        button.classList.add(
            "active"
        );


        button.innerHTML = `
            <i class="fa-solid fa-check"></i>
            24 Hrs
        `;

    }

}


/* ==========================================================
   TOGGLE RIGHT TIME MODE
========================================================== */

function toggleRightTimeMode() {

    const button =
        document.getElementById(
            "wtRightTimeButton"
        );

    const input =
        document.getElementById(
            "wtAdvanceMinutes"
        );


    if (
        !button ||
        !input
    ) {

        return;

    }


    if (
        wtPatientArrivalMode ===
        "right_time"
    ) {

        /*
            Switch back to
            advance arrival mode.
        */

        wtPatientArrivalMode =
            "advance";


        input.disabled =
            false;


        button.classList.remove(
            "active"
        );


        button.innerHTML = `
            <i class="fa-solid fa-bullseye"></i>
            Right Time
        `;


    } else {

        /*
            Patient should arrive
            at the exact appointment time.
        */

        wtPatientArrivalMode =
            "right_time";


        wtPatientArrivalBeforeMinutes =
            0;


        input.value =
            "0";


        input.disabled =
            true;


        button.classList.add(
            "active"
        );


        button.innerHTML = `
            <i class="fa-solid fa-check"></i>
            Right Time
        `;

    }

}

/* ==========================================================
   PATIENT ARRIVAL MINUTES
========================================================== */

/* ==========================================================
   PATIENT ARRIVAL MINUTES
========================================================== */

/* ==========================================================
   PATIENT ARRIVAL MINUTES
========================================================== */

function handleAdvanceMinutesInput(event) {

    const input =
        event.target;


    let value =
        Number(
            input.value
        );


    if (
        Number.isNaN(value)
    ) {

        value = 1;

    }


    /*
        When Advance mode is active,
        minimum is 1 minute.
    */

    if (value < 1) {

        value = 1;

    }


    /*
        Maximum allowed is 20 minutes.
    */

    if (value > 20) {

        value = 20;

        showAlert(
            "wtSetupMessage",
            "Patient arrival time cannot be more than 20 minutes.",
            "error"
        );

    }


    input.value =
        value;


    wtPatientArrivalBeforeMinutes =
        value;

}

/* ==========================================================
   CREATE NEW SCHEDULE
========================================================== */

function createSchedule() {

    const hospitalSelect =
        document.getElementById(
            "wtHospitalSelect"
        );

    const opdFrom =
        document.getElementById(
            "wtOpdFrom"
        );

    const opdTo =
        document.getElementById(
            "wtOpdTo"
        );


    const hospitalId =
        hospitalSelect.value;

    const from =
        opdFrom.value;

    const to =
        opdTo.value;


    const advanceMinutesInput =
    document.getElementById(
        "wtAdvanceMinutes"
    );

    const advanceMinutes =
    wtPatientArrivalMode ===
        "right_time"
            ? 0
            : Number(
                advanceMinutesInput.value || 0
            );


    clearAlert(
        "wtSetupMessage"
    );


    if (!hospitalId) {

        showAlert(
            "wtSetupMessage",
            "Please select a hospital.",
            "error"
        );

        return;

    }


    if (
        wtOpdBookingMode !== "24_hours" &&
        (!from || !to)
    ) {

        showAlert(
            "wtSetupMessage",
            "Please enter both OPD Booking From and To timings, or select 24 Hrs.",
            "error"
        );

        return;

    }


    if (
        wtOpdBookingMode !== "24_hours" &&
        from >= to
    ) {

        showAlert(
            "wtSetupMessage",
            "OPD Booking To time must be later than From time.",
            "error"
        );

        return;

    }

if (
    wtPatientArrivalMode === "advance" &&
    (
        advanceMinutes < 1 ||
        advanceMinutes > 20
    )
) {

    showAlert(
        "wtSetupMessage",
        "Patient arrival time must be between 1 and 20 minutes, or select Right Time.",
        "error"
    );

    return;

}


    /*
        IMPORTANT:

        Slot timings are intentionally EMPTY here.

        The doctor will manually enter slot
        From/To after clicking Create Schedule.
    */

wtCurrentSchedule = {

    id: null,

    hospital_id:
        hospitalId,


    /*
        OPD BOOKING SETTINGS
    */

    opd_booking_mode:
        wtOpdBookingMode,


    opd_booking_from:
        wtOpdBookingMode === "24_hours"
            ? null
            : from,


    opd_booking_to:
        wtOpdBookingMode === "24_hours"
            ? null
            : to,


    /*
        PATIENT ARRIVAL SETTINGS
    */

    patient_arrival_mode:
        wtPatientArrivalMode,


    patient_arrival_before_minutes:
        wtPatientArrivalMode === "right_time"
            ? 0
            : advanceMinutes,


    days: []

};


    wtEditingScheduleId = null;


    openBuilder();

}


/* ==========================================================
   OPEN BUILDER
========================================================== */

function openBuilder() {

    const setupCard =
        document.getElementById(
            "wtSetupCard"
        );

    const builderCard =
        document.getElementById(
            "wtBuilderCard"
        );

    const hospitalSelect =
        document.getElementById(
            "wtHospitalSelect"
        );


    if (!wtCurrentSchedule) {

        return;

    }


    const selectedOption =
        hospitalSelect.options[
            hospitalSelect.selectedIndex
        ];


    const hospitalName =
        selectedOption
            ? selectedOption.textContent
            : "Hospital";


    document.getElementById(
        "wtBuilderHospital"
    ).textContent =
        hospitalName;


const builderOpdTiming =
    document.getElementById(
        "wtBuilderOpdTiming"
    );


if (
    wtCurrentSchedule.opd_booking_mode ===
    "24_hours"
) {

    builderOpdTiming.textContent =
        "24 Hours";

} else {

    builderOpdTiming.textContent =
        formatTime(
            wtCurrentSchedule.opd_booking_from
        )
        +
        " - "
        +
        formatTime(
            wtCurrentSchedule.opd_booking_to
        );

}


    setupCard.hidden = true;

    builderCard.hidden = false;


    resetSlotForm();

    renderWeeklyDays();

}


/* ==========================================================
   BACK TO SETUP
========================================================== */

function backToSetup() {

    const builderCard =
        document.getElementById(
            "wtBuilderCard"
        );

    const setupCard =
        document.getElementById(
            "wtSetupCard"
        );


    builderCard.hidden = true;

    setupCard.hidden = false;

}


/* ==========================================================
   TOGGLE DAY OFF
========================================================== */

function toggleDayOffMode() {

    const dayOff =
        document.getElementById(
            "wtDayOff"
        );

    const from =
        document.getElementById(
            "wtSlotFrom"
        );

    const to =
        document.getElementById(
            "wtSlotTo"
        );

    const description =
        document.getElementById(
            "wtDescriptionSelect"
        );


    const slotSelect =
        document.getElementById(
            "wtSlotSelect"
        );


    const isDayOff =
        dayOff.checked;


    from.disabled =
        isDayOff;

    to.disabled =
        isDayOff;

    description.disabled =
        isDayOff;

    slotSelect.disabled =
        isDayOff;


    if (isDayOff) {

        from.value = "";

        to.value = "";

        description.value = "";

        slotSelect.value = "";

    }

}


/* ==========================================================
   ADD SLOT
========================================================== */

function addSlot() {

    if (!wtCurrentSchedule) {

        return;

    }


    const day =
        document.getElementById(
            "wtDaySelect"
        ).value;


    const slotSelect =
        document.getElementById(
            "wtSlotSelect"
        );


    const slotNumber =
        slotSelect.value;


    const from =
        document.getElementById(
            "wtSlotFrom"
        ).value;


    const to =
        document.getElementById(
            "wtSlotTo"
        ).value;


    const description =
        document.getElementById(
            "wtDescriptionSelect"
        ).value;

    const patientCountInput =
    document.getElementById(
        "wtPatientCount"
    );

    const patientCount =
        Number(
            patientCountInput
                ? patientCountInput.value
                : 0
        );


    const isDayOff =
        document.getElementById(
            "wtDayOff"
        ).checked;


    clearAlert(
        "wtEntryMessage"
    );


    /* ======================================================
       DAY VALIDATION
    ======================================================= */

    if (!day) {

        showAlert(
            "wtEntryMessage",
            "Please select a day.",
            "error"
        );

        return;

    }


    /* ======================================================
       SLOT VALIDATION
    ======================================================= */

    if (
        !isDayOff &&
        !slotNumber
    ) {

        showAlert(
            "wtEntryMessage",
            "Please select a shift.",
            "error"
        );

        return;

    }


    const dayData =
        getDayData(day);


    /* ======================================================
       DAY OFF
    ======================================================= */

    if (isDayOff) {

        if (
            dayData &&
            !dayData.day_off &&
            dayData.slots.length > 0
        ) {

            showAlert(
                "wtEntryMessage",
                `${day} already has shift. Delete those shift before marking the day as Day Off.`,
                "error"
            );

            return;

        }


        if (
            dayData &&
            dayData.day_off
        ) {

            showAlert(
                "wtEntryMessage",
                `${day} is already marked as Day Off.`,
                "error"
            );

            return;

        }


        wtCurrentSchedule.days.push({

            day:
                day,

            day_off:
                true,

            slots: []

        });


        sortDays();

        renderWeeklyDays();

        resetSlotForm();

        showAlert(
            "wtEntryMessage",
            `${day} has been marked as Day Off.`,
            "success"
        );

        return;

    }


    /* ======================================================
       NORMAL SLOT VALIDATION
    ======================================================= */

    if (!from || !to) {

        showAlert(
            "wtEntryMessage",
            "Please enter both From and To timings.",
            "error"
        );

        return;

    }


    if (from >= to) {

        showAlert(
            "wtEntryMessage",
            "Shift To time must be later than From time.",
            "error"
        );

        return;

    }


    if (!description) {

        showAlert(
            "wtEntryMessage",
            "Please select a description.",
            "error"
        );

        return;

    }
    /* ======================================================
   PATIENT COUNT VALIDATION
======================================================= */

if (
    !Number.isInteger(patientCount) ||
    patientCount < 1
) {

    showAlert(
        "wtEntryMessage",
        "Please enter the number of patients for this shift.",
        "error"
    );

    return;

}


    /* ======================================================
       CHECK DAY OFF
    ======================================================= */

    if (
        dayData &&
        dayData.day_off
    ) {

        showAlert(
            "wtEntryMessage",
            `${day} is marked as Day Off. Remove Day Off before adding a shift.`,
            "error"
        );

        return;

    }


    /* ======================================================
       MAXIMUM 4 SLOTS
    ======================================================= */

    if (
        dayData &&
        dayData.slots.length >= 4
    ) {

        showAlert(
            "wtEntryMessage",
            `${day} already has the maximum of 4 shifts.`,
            "error"
        );

        return;

    }


    /* ======================================================
       CHECK DUPLICATE SLOT NUMBER
    ======================================================= */

    if (dayData) {

        const duplicateSlot =
            dayData.slots.some(
                slot =>
                    Number(slot.slot) ===
                    Number(slotNumber)
            );


        if (duplicateSlot) {

            showAlert(
                "wtEntryMessage",
                `${day} already has Shift ${slotNumber}. Please select another shift.`,
                "error"
            );

            return;

        }

    }


    /* ======================================================
       CHECK DUPLICATE TIMING
    ======================================================= */

    if (dayData) {

        const duplicateTiming =
            dayData.slots.some(
                slot => {

                    return (
                        slot.from === from &&
                        slot.to === to
                    );

                }
            );


        if (duplicateTiming) {

            showAlert(
                "wtEntryMessage",
                `This time shift already exists for ${day}.`,
                "error"
            );

            return;

        }

    }

    const patientDuration =
    calculatePatientDuration(
        from,
        to,
        patientCount
    );
    /* ======================================================
       CREATE DAY IF REQUIRED
    ======================================================= */

    let targetDay =
        dayData;


    if (!targetDay) {

        targetDay = {

            day:
                day,

            day_off:
                false,

            slots: []

        };


        wtCurrentSchedule.days.push(
            targetDay
        );

    }


    /* ======================================================
       ADD SLOT
    ======================================================= */

targetDay.slots.push({

    id:
        generateId("SL"),

    slot:
        Number(slotNumber),

    from:
        from,

    to:
        to,

    patients:
        patientCount,

    patient_duration_minutes:
        patientDuration,

    description:
        description

});


    sortDays();

    renderWeeklyDays();

    resetSlotForm();


    showAlert(
        "wtEntryMessage",
        `${day} Shift ${slotNumber} added successfully.`,
        "success"
    );

}


/* ==========================================================
   UPDATE SLOT LIMIT MESSAGE
========================================================== */

function updateSlotLimitMessage() {

    const day =
        document.getElementById(
            "wtDaySelect"
        ).value;


    if (
        !day ||
        !wtCurrentSchedule
    ) {

        clearAlert(
            "wtEntryMessage"
        );

        return;

    }


    const dayData =
        getDayData(day);


    if (!dayData) {

        clearAlert(
            "wtEntryMessage"
        );

        return;

    }


    if (dayData.day_off) {

        showAlert(
            "wtEntryMessage",
            `${day} is currently marked as Day Off.`,
            "info"
        );

        return;

    }


    if (dayData.slots.length >= 4) {

        showAlert(
            "wtEntryMessage",
            `${day} already has 4 / 4 shifts.`,
            "info"
        );

        return;

    }


    clearAlert(
        "wtEntryMessage"
    );

}


/* ==========================================================
   GET DAY
========================================================== */

function getDayData(day) {

    if (
        !wtCurrentSchedule ||
        !Array.isArray(
            wtCurrentSchedule.days
        )
    ) {

        return null;

    }


    return wtCurrentSchedule.days.find(
        item =>
            item.day === day
    ) || null;

}


/* ==========================================================
   SORT DAYS
========================================================== */

function sortDays() {

    if (!wtCurrentSchedule) {

        return;

    }


    wtCurrentSchedule.days.sort(
        (a, b) => {

            return (
                WT_DAYS.indexOf(a.day)
                -
                WT_DAYS.indexOf(b.day)
            );

        }
    );


    wtCurrentSchedule.days.forEach(
        dayData => {

            dayData.slots.sort(
                (a, b) => {

                    return (
                        Number(a.slot || 0)
                        -
                        Number(b.slot || 0)
                    );

                }
            );

        }
    );

}


/* ==========================================================
   CALCULATE PATIENT DURATION
========================================================== */

function calculatePatientDuration(fromTime, toTime, patientCount) {

    if (
        !fromTime ||
        !toTime ||
        !patientCount ||
        Number(patientCount) <= 0
    ) {
        return 0;
    }

    const fromParts =
        fromTime.split(":").map(Number);

    const toParts =
        toTime.split(":").map(Number);

    let fromMinutes =
        (fromParts[0] * 60) +
        fromParts[1];

    let toMinutes =
        (toParts[0] * 60) +
        toParts[1];

    /*
     * Handle overnight timing.
     *
     * Example:
     * 23:00 -> 01:00
     */

    if (toMinutes <= fromMinutes) {

        toMinutes += 24 * 60;

    }

    const totalMinutes =
        toMinutes - fromMinutes;

    const duration =
        totalMinutes / Number(patientCount);

    return Number(
        duration.toFixed(2)
    );
}

/* ==========================================================
   FORMAT PATIENT DURATION
========================================================== */

function formatPatientDuration(minutes) {

    if (
        !minutes ||
        Number(minutes) <= 0
    ) {
        return "—";
    }

    const value =
        Number(minutes);

    /*
     * Whole number
     */

    if (
        Number.isInteger(value)
    ) {

        return `${value} min`;

    }

    return `${value.toFixed(2)} min`;
}

/* ==========================================================
   RENDER WEEKLY DAYS
========================================================== */

function renderWeeklyDays() {

    const container =
        document.getElementById(
            "wtDaysList"
        );

    const empty =
        document.getElementById(
            "wtScheduleEmpty"
        );


    if (!container) {

        return;

    }


    container.innerHTML = "";


    if (
        !wtCurrentSchedule ||
        !wtCurrentSchedule.days.length
    ) {

        empty.hidden = false;

        updateTotalSlots();

        return;

    }


    empty.hidden = true;


    wtCurrentSchedule.days.forEach(
        (dayData, index) => {

            container.appendChild(
                createDayAccordion(
                    dayData,
                    index
                )
            );

        }
    );


    updateTotalSlots();

}


/* ==========================================================
   CREATE DAY ACCORDION
========================================================== */

function createDayAccordion(
    dayData,
    index
) {

    const wrapper =
        document.createElement(
            "div"
        );


    wrapper.className =
        "wt-day-accordion";


    const slotCount =
        dayData.day_off
            ? 0
            : dayData.slots.length;


    const dayNumber =
        WT_DAYS.indexOf(
            dayData.day
        ) + 1;


    wrapper.innerHTML = `

        <div
            class="wt-day-header"
            data-day-index="${index}"
        >

            <div class="wt-day-main">

                <div class="wt-day-number">
                    ${dayNumber}
                </div>

                <div class="wt-day-name-wrap">

                    <strong>
                        ${escapeHtml(dayData.day)}
                    </strong>

                    <span>
                        ${
                            dayData.day_off
                                ? "No OPD available"
                                : `${slotCount} / 4 shift added`
                        }
                    </span>

                </div>

            </div>


            <div class="wt-day-right">

                ${
                    dayData.day_off

                        ? `
                            <span class="wt-status-badge wt-off-badge">
                                <i class="fa-solid fa-moon"></i>
                                Day Off
                            </span>
                          `

                        : `
                            <span class="wt-status-badge wt-active-badge">
                                <i class="fa-solid fa-circle-check"></i>
                                ${slotCount} Slot${slotCount !== 1 ? "s" : ""}
                            </span>
                          `
                }


                <button
                    type="button"
                    class="wt-chevron-btn"
                    title="Show shifts"
                >

                    <i class="fa-solid fa-chevron-down"></i>

                </button>

            </div>

        </div>


        <div class="wt-day-content">

            <div class="wt-day-content-inner">

                ${
                    dayData.day_off

                        ? renderDayOffContent(
                            dayData
                        )

                        : renderSlotsContent(
                            dayData
                        )
                }

            </div>

        </div>

    `;


    const header =
        wrapper.querySelector(
            ".wt-day-header"
        );


    header.addEventListener(
        "click",
        event => {

            if (
                event.target.closest(
                    ".wt-slot-action"
                )
            ) {

                return;

            }


            wrapper.classList.toggle(
                "wt-day-open"
            );

        }
    );


    bindDayContentActions(
        wrapper,
        dayData
    );


    return wrapper;

}


/* ==========================================================
   RENDER DAY OFF
========================================================== */

function renderDayOffContent(
    dayData
) {

    return `

        <div class="wt-day-off-content">

            <div class="wt-day-off-large-icon">

                <i class="fa-solid fa-mug-hot"></i>

            </div>

            <div>

                <strong>
                    ${escapeHtml(dayData.day)} is a Day Off
                </strong>

                <p>
                    No OPD shifts are scheduled for this day.
                </p>

            </div>

            <button
                type="button"
                class="wt-remove-day-off wt-slot-action"
            >

                <i class="fa-solid fa-rotate-left"></i>

                Remove Day Off

            </button>

        </div>

    `;

}


/* ==========================================================
   RENDER SLOTS
========================================================== */

// function renderSlotsContent(
//     dayData
// ) {

//     let html = "";


//     dayData.slots.forEach(
//         (slot, index) => {

//             /*
//                 Older saved/demo data may not contain
//                 slot number.

//                 In that case use the current position
//                 temporarily.
//             */

//             const slotNumber =
//                 Number(slot.slot) ||
//                 (index + 1);


//             html += `

//                 <div class="wt-slot-row">

//                     <div class="wt-slot-number">

//                         ${slotNumber}

//                     </div>


//                     <div class="wt-slot-time">

//                         <span>
//                             ${formatTime(slot.from)}
//                         </span>

//                         <i class="fa-solid fa-arrow-right"></i>

//                         <span>
//                             ${formatTime(slot.to)}
//                         </span>

//                     </div>


//                     <div class="wt-slot-description">

//                         <i class="fa-solid fa-tag"></i>

//                         ${escapeHtml(
//                             slot.description
//                         )}

//                     </div>

//                     <div class="wt-slot-patients">

//                     <div class="wt-slot-patient-item">

//                         <span>
//                             <i class="fa-solid fa-users"></i>
//                             Patients
//                         </span>

//                         <strong>
//                             ${Number(slot.patients || 0)}
//                         </strong>

//                     </div>


//                     <div class="wt-slot-patient-item">

//                         <span>
//                             <i class="fa-regular fa-clock"></i>
//                             Time / Patient
//                         </span>

//                         <strong>
//                             ${
//                                 formatPatientDuration(
//                                     slot.patient_duration_minutes
//                                 )
//                             }
//                         </strong>

//                     </div>

//                 </div>


//                     <div class="wt-slot-actions">

//                         <button
//                             type="button"
//                             class="wt-slot-action wt-edit-slot"
//                             data-slot-id="${escapeHtml(slot.id)}"
//                             data-day="${escapeHtml(dayData.day)}"
//                             title="Edit Shift"
//                         >

//                             <i class="fa-solid fa-pen"></i>

//                         </button>


//                         <button
//                             type="button"
//                             class="wt-slot-action wt-delete-slot"
//                             data-slot-id="${escapeHtml(slot.id)}"
//                             data-day="${escapeHtml(dayData.day)}"
//                             title="Delete Shift"
//                         >

//                             <i class="fa-solid fa-trash"></i>

//                         </button>

//                     </div>

//                 </div>

//             `;

//         }
//     );


//     if (
//         dayData.slots.length < 4
//     ) {

//         html += `

//             <button
//                 type="button"
//                 class="wt-inline-add-slot wt-slot-action"
//                 data-day="${escapeHtml(dayData.day)}"
//             >

//                 <i class="fa-solid fa-plus"></i>

//                 Add Shift

//                 <span>
//                     ${dayData.slots.length} / 4
//                 </span>

//             </button>

//         `;

//     } else {

//         html += `

//             <div class="wt-slot-limit">

//                 <i class="fa-solid fa-circle-info"></i>

//                 Maximum 4 shifts reached for
//                 ${escapeHtml(dayData.day)}.

//             </div>

//         `;

//     }


//     return html;

// }


/* ==========================================================
   RENDER SLOTS
========================================================== */

function renderSlotsContent(dayData) {

    let html = "";

    dayData.slots.forEach((slot, index) => {

        const slotNumber =
            Number(slot.slot) || (index + 1);

        const patientCount =
            Number(slot.patients || 0);

        const patientDuration =
            formatPatientDuration(
                slot.patient_duration_minutes
            );

        html += `
            <div class="wt-slot-row">

                <div class="wt-slot-number">
                    ${slotNumber}
                </div>

                <div class="wt-slot-time">

                    <span>
                        ${formatTime(slot.from)}
                    </span>

                    <i class="fa-solid fa-arrow-right"></i>

                    <span>
                        ${formatTime(slot.to)}
                    </span>

                </div>

                <div class="wt-slot-description">

                    <i class="fa-solid fa-tag"></i>

                    ${escapeHtml(slot.description)}

                </div>

                <div class="wt-slot-patients">

                    <div class="wt-slot-patient-item">

                        <span>
                            <i class="fa-solid fa-users"></i>
                            Patients
                        </span>

                        <strong>
                            ${patientCount}
                        </strong>

                    </div>

                    <div class="wt-slot-patient-item">

                        <span>
                            <i class="fa-regular fa-clock"></i>
                            Time / Patient
                        </span>

                        <strong>
                            ${patientDuration}
                        </strong>

                    </div>

                </div>

                <div class="wt-slot-actions">

                    <button
                        type="button"
                        class="wt-slot-action wt-edit-slot"
                        data-slot-id="${escapeHtml(slot.id)}"
                        data-day="${escapeHtml(dayData.day)}"
                        title="Edit Shift"
                    >

                        <i class="fa-solid fa-pen"></i>

                    </button>

                    <button
                        type="button"
                        class="wt-slot-action wt-delete-slot"
                        data-slot-id="${escapeHtml(slot.id)}"
                        data-day="${escapeHtml(dayData.day)}"
                        title="Delete Shift"
                    >

                        <i class="fa-solid fa-trash"></i>

                    </button>

                </div>

            </div>
        `;
    });


    /* ======================================================
       ADD SHIFT
    ====================================================== */

    if (dayData.slots.length < 4) {

        html += `
            <button
                type="button"
                class="wt-inline-add-slot wt-slot-action"
                data-day="${escapeHtml(dayData.day)}"
            >

                <i class="fa-solid fa-plus"></i>

                Add Shift

                <span>
                    ${dayData.slots.length} / 4
                </span>

            </button>
        `;

    } else {

        html += `
            <div class="wt-slot-limit">

                <i class="fa-solid fa-circle-info"></i>

                Maximum 4 shifts reached for
                ${escapeHtml(dayData.day)}.

            </div>
        `;

    }

    return html;
}


/* ==========================================================
   BIND DAY ACTIONS
========================================================== */

function bindDayContentActions(
    wrapper,
    dayData
) {

    wrapper
        .querySelectorAll(
            ".wt-edit-slot"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                event => {

                    event.stopPropagation();

                    editSlot(
                        dayData.day,
                        button.dataset.slotId
                    );

                }
            );

        });


    wrapper
        .querySelectorAll(
            ".wt-delete-slot"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                event => {

                    event.stopPropagation();

                    deleteSlot(
                        dayData.day,
                        button.dataset.slotId
                    );

                }
            );

        });


    const removeDayOff =
        wrapper.querySelector(
            ".wt-remove-day-off"
        );


    if (removeDayOff) {

        removeDayOff.addEventListener(
            "click",
            event => {

                event.stopPropagation();

                removeDayOffDay(
                    dayData.day
                );

            }
        );

    }


    wrapper
        .querySelectorAll(
            ".wt-inline-add-slot"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                event => {

                    event.stopPropagation();

                    startAddingSlotForDay(
                        button.dataset.day
                    );

                }
            );

        });

}


/* ==========================================================
   START ADDING SLOT FOR SPECIFIC DAY
========================================================== */

function startAddingSlotForDay(day) {

    const daySelect =
        document.getElementById(
            "wtDaySelect"
        );


    daySelect.value =
        day;


    resetSlotForm(
        false
    );


    daySelect.value =
        day;


    document
        .getElementById(
            "wtSlotFrom"
        )
        .focus();


    showAlert(
        "wtEntryMessage",
        `Add a new shift for ${day}.`,
        "info"
    );


    window.scrollTo({

        top:
            document.querySelector(
                ".wt-entry-panel"
            ).getBoundingClientRect().top
            +
            window.scrollY
            -
            100,

        behavior:
            "smooth"

    });

}


/* ==========================================================
   EDIT SLOT
========================================================== */

function editSlot(
    day,
    slotId
) {

    const dayData =
        getDayData(day);


    if (!dayData) {

        return;

    }


    const slot =
        dayData.slots.find(
            item =>
                item.id === slotId
        );


    if (!slot) {

        return;

    }


    wtEditingDay =
        day;

    wtEditingSlotId =
        slotId;


    document.getElementById(
        "wtDaySelect"
    ).value =
        day;


    /*
        IMPORTANT:

        Show the actual Slot number
        in the dropdown while editing.
    */

    document.getElementById(
        "wtSlotSelect"
    ).value =
        String(
            slot.slot || ""
        );


    document.getElementById(
        "wtSlotFrom"
    ).value =
        slot.from;


    document.getElementById(
        "wtSlotTo"
    ).value =
        slot.to;


    document.getElementById(
        "wtDescriptionSelect"
    ).value =
        slot.description;


    const patientCountInput =
        document.getElementById(
            "wtPatientCount"
        );

    if (patientCountInput) {

        patientCountInput.value =
            slot.patients || "";

    }


    document.getElementById(
        "wtDayOff"
    ).checked =
        false;


    toggleDayOffMode();


    const button =
        document.getElementById(
            "wtAddSlotButton"
        );


    button.innerHTML = `
        <i class="fa-solid fa-check"></i>
        Update Shift
    `;


    button.dataset.mode =
        "edit";


    showAlert(
        "wtEntryMessage",
        `Editing ${day} Shift ${slot.slot || ""}. Make your changes and click Update Shift.`,
        "info"
    );


    document
        .getElementById(
            "wtSlotFrom"
        )
        .focus();


    window.scrollTo({

        top:
            document.querySelector(
                ".wt-entry-panel"
            ).getBoundingClientRect().top
            +
            window.scrollY
            -
            100,

        behavior:
            "smooth"

    });

}


/* ==========================================================
   UPDATE SLOT
========================================================== */

function updateExistingSlot() {

    const day =
        document.getElementById(
            "wtDaySelect"
        ).value;


    const slotNumber =
        document.getElementById(
            "wtSlotSelect"
        ).value;


    const from =
        document.getElementById(
            "wtSlotFrom"
        ).value;


    const to =
        document.getElementById(
            "wtSlotTo"
        ).value;


    const description =
        document.getElementById(
                "wtDescriptionSelect"
            ).value;

            const patientCountInput =
        document.getElementById(
            "wtPatientCount"
        );

    const patientCount =
        Number(
            patientCountInput
                ? patientCountInput.value
                : 0
        );


    clearAlert(
        "wtEntryMessage"
    );


    if (
        !day ||
        !slotNumber ||
        !from ||
        !to ||
        !description
    ) {

        showAlert(
            "wtEntryMessage",
            "Please complete all shift fields.",
            "error"
        );

        return;

    }
    if (
    !Number.isInteger(patientCount) ||
    patientCount < 1
) {

    showAlert(
        "wtEntryMessage",
        "Please enter the number of patients for this shift.",
        "error"
    );

    return;

}


    if (from >= to) {

        showAlert(
            "wtEntryMessage",
            "Shift To time must be later than From time.",
            "error"
        );

        return;

    }


    const dayData =
        getDayData(
            wtEditingDay
        );


    if (!dayData) {

        return;

    }


    const slot =
        dayData.slots.find(
            item =>
                item.id ===
                wtEditingSlotId
        );


    if (!slot) {

        return;

    }


    /*
        Prevent changing to a Slot number
        that already belongs to another slot.
    */

    const duplicateSlot =
        dayData.slots.some(
            item => {

                return (
                    item.id !==
                    wtEditingSlotId &&
                    Number(item.slot) ===
                    Number(slotNumber)
                );

            }
        );


    if (duplicateSlot) {

        showAlert(
            "wtEntryMessage",
            `${day} already has Shift ${slotNumber}. Please select another shift.`,
            "error"
        );

        return;

    }


    /*
        Prevent duplicate timing.
    */

    const duplicateTiming =
        dayData.slots.some(
            item => {

                return (
                    item.id !==
                    wtEditingSlotId &&
                    item.from === from &&
                    item.to === to
                );

            }
        );


    if (duplicateTiming) {

        showAlert(
            "wtEntryMessage",
            `Another shift with the same timing already exists for ${day}.`,
            "error"
        );

        return;

    }

    const patientDuration =
    calculatePatientDuration(
        from,
        to,
        patientCount
    );


        slot.slot =
            Number(slotNumber);

        slot.from =
            from;

        slot.to =
            to;

        slot.patients =
            patientCount;

        slot.patient_duration_minutes =
            patientDuration;

        slot.description =
            description;


    wtEditingDay =
        null;

    wtEditingSlotId =
        null;


    sortDays();

    resetSlotForm();

    renderWeeklyDays();


    showAlert(
        "wtEntryMessage",
        `Shift ${slotNumber} updated successfully.`,
        "success"
    );

}


/* ==========================================================
   DELETE SLOT
========================================================== */

function deleteSlot(
    day,
    slotId
) {

    const dayData =
        getDayData(day);


    if (!dayData) {

        return;

    }


    const confirmed =
        confirm(
            `Are you sure you want to delete this shift from ${day}?`
        );


    if (!confirmed) {

        return;

    }


    dayData.slots =
        dayData.slots.filter(
            slot =>
                slot.id !== slotId
        );


    /*
        If a day has no slots anymore,
        remove the day completely.

        This keeps the main table short.
    */

    if (
        dayData.slots.length === 0
    ) {

        wtCurrentSchedule.days =
            wtCurrentSchedule.days.filter(
                item =>
                    item.day !== day
            );

    }


    renderWeeklyDays();

}


/* ==========================================================
   REMOVE DAY OFF
========================================================== */

function removeDayOffDay(day) {

    const confirmed =
        confirm(
            `Remove Day Off from ${day}?`
        );


    if (!confirmed) {

        return;

    }


    wtCurrentSchedule.days =
        wtCurrentSchedule.days.filter(
            item =>
                item.day !== day
        );


    renderWeeklyDays();

}


/* ==========================================================
   RESET SLOT FORM
========================================================== */

function resetSlotForm(
    resetDay = true
) {

    const daySelect =
        document.getElementById(
            "wtDaySelect"
        );


    const slotSelect =
        document.getElementById(
            "wtSlotSelect"
        );


    const from =
        document.getElementById(
            "wtSlotFrom"
        );


    const to =
        document.getElementById(
            "wtSlotTo"
        );


    const description =
        document.getElementById(
            "wtDescriptionSelect"
        );


    const dayOff =
        document.getElementById(
            "wtDayOff"
        );


    const addButton =
        document.getElementById(
            "wtAddSlotButton"
        );


    if (resetDay) {

        daySelect.value =
            "";

    }


    slotSelect.value =
        "";


    from.value =
        "";

    to.value =
        "";

    description.value =
        "";

    dayOff.checked =
        false;


    slotSelect.disabled =
        false;

    from.disabled =
        false;

    to.disabled =
        false;

    description.disabled =
        false;


    wtEditingDay =
        null;

    wtEditingSlotId =
        null;


    addButton.innerHTML = `
        <i class="fa-solid fa-plus"></i>
        Add Shift
    `;


    addButton.dataset.mode =
        "add";

}


/* ==========================================================
   ADD / UPDATE BUTTON HANDLER
========================================================== */

function handleAddSlotButton() {

    const button =
        document.getElementById(
            "wtAddSlotButton"
        );


    if (
        button &&
        button.dataset.mode === "edit"
    ) {

        updateExistingSlot();

        return;

    }


    addSlot();

}


/* ==========================================================
   SAVE SCHEDULE
========================================================== */

async function saveSchedule() {

    if (!wtCurrentSchedule) {

        return;

    }


    clearAlert(
        "wtEntryMessage"
    );


    if (
        !wtCurrentSchedule.days ||
        wtCurrentSchedule.days.length === 0
    ) {

        showAlert(
            "wtEntryMessage",
            "Please add at least one day or mark a day as Day Off.",
            "error"
        );

        return;

    }


    /*
        Make sure no slot is currently being edited.
    */

    if (wtEditingSlotId) {

        showAlert(
            "wtEntryMessage",
            "Please update the shift first before saving the complete schedule.",
            "error"
        );

        return;

    }


    sortDays();


    /*
        Backend payload.

        The OPD booking timing is separate from
        individual slot timings.

        Slot number is also sent to backend.
    */

const payload = {

    hospital_id:
        wtCurrentSchedule.hospital_id,


    /*
        OPD BOOKING
    */

    opd_booking_mode:
        wtCurrentSchedule.opd_booking_mode,


    opd_booking_from:
        wtCurrentSchedule.opd_booking_from,


    opd_booking_to:
        wtCurrentSchedule.opd_booking_to,


    /*
        PATIENT ARRIVAL
    */

    patient_arrival_mode:
        wtCurrentSchedule.patient_arrival_mode,


    patient_arrival_before_minutes:
        Number(
            wtCurrentSchedule
                .patient_arrival_before_minutes || 0
        ),


    /*
        WEEKLY DAYS / SHIFTS
    */

    days:
            wtCurrentSchedule.days.map(
                dayData => ({

                    day:
                        dayData.day,

                    day_off:
                        Boolean(
                            dayData.day_off
                        ),

                    slots:
                        dayData.slots.map(
                            slot => ({

                                id:
                                    slot.id,

                                slot:
                                    Number(
                                        slot.slot
                                    ),

                                from:
                                    slot.from,

                                to:
                                    slot.to,

                                description:
                                    slot.description

                            })
                        )

                })
            )

    };


    /*
        IMPORTANT:

        EDIT = UPDATE

        CREATE = POST
    */

    try {

        if (wtEditingScheduleId) {

            /*
                BACKEND:

                await fetch(
                    `${WEEKLY_TIMINGS_API.schedules}/${wtEditingScheduleId}`,
                    {
                        method: "PUT",
                        headers: {
                            "Content-Type":
                                "application/json"
                        },
                        body:
                            JSON.stringify(payload)
                    }
                );
            */


            const index =
                wtSavedSchedules.findIndex(
                    schedule =>
                        schedule.id ===
                        wtEditingScheduleId
                );


            if (index !== -1) {

                wtSavedSchedules[index] = {

                    ...cloneObject(
                        wtCurrentSchedule
                    ),

                    id:
                        wtEditingScheduleId

                };

            }


            showSuccessMessage(
                "Schedule updated successfully."
            );

        } else {

            /*
                BACKEND:

                await fetch(
                    WEEKLY_TIMINGS_API.schedules,
                    {
                        method: "POST",
                        headers: {
                            "Content-Type":
                                "application/json"
                        },
                        body:
                            JSON.stringify(payload)
                    }
                );
            */


            const newSchedule = {

                ...cloneObject(
                    wtCurrentSchedule
                ),

                id:
                    generateId("SCH")

            };


            wtSavedSchedules.push(
                newSchedule
            );


            showSuccessMessage(
                "Schedule created successfully."
            );

        }


        resetAfterSave();

        renderSavedSchedules();


    } catch (error) {

        console.error(error);

        showAlert(
            "wtEntryMessage",
            "Unable to save the schedule.",
            "error"
        );

    }

}


/* ==========================================================
   RESET AFTER SAVE
========================================================== */

function resetAfterSave() {

    wtCurrentSchedule =
        null;

    wtEditingScheduleId =
        null;

    wtEditingSlotId =
        null;

    wtEditingDay =
        null;


    document.getElementById(
        "wtBuilderCard"
    ).hidden = true;


    document.getElementById(
        "wtSetupCard"
    ).hidden = false;


    document.getElementById(
        "wtHospitalSelect"
    ).value = "";


    document.getElementById(
        "wtOpdFrom"
    ).value = "";


    document.getElementById(
        "wtOpdTo"
    ).value = "";

    /* ======================================================
   RESET OPD BOOKING SETTINGS
====================================================== */

wtOpdBookingMode =
    "timed";


wtPatientArrivalMode =
    "advance";


wtPatientArrivalBeforeMinutes =
    1;


const opdFrom =
    document.getElementById(
        "wtOpdFrom"
    );

const opdTo =
    document.getElementById(
        "wtOpdTo"
    );

const advanceMinutes =
    document.getElementById(
        "wtAdvanceMinutes"
    );

const hours24Button =
    document.getElementById(
        "wt24HoursButton"
    );

const rightTimeButton =
    document.getElementById(
        "wtRightTimeButton"
    );


opdFrom.disabled =
    false;

opdTo.disabled =
    false;

advanceMinutes.disabled =
    false;


advanceMinutes.value =
    "1";


hours24Button.classList.remove(
    "active"
);

hours24Button.innerHTML = `
    <i class="fa-regular fa-clock"></i>
    24 Hrs
`;


rightTimeButton.classList.remove(
    "active"
);

rightTimeButton.innerHTML = `
    <i class="fa-solid fa-bullseye"></i>
    Right Time
`;


    resetSlotForm();

}


/* ==========================================================
   CANCEL BUILDER
========================================================== */

function cancelBuilder() {

    const confirmed =
        confirm(
            "Are you sure you want to cancel? Unsaved schedule changes will be lost."
        );


    if (!confirmed) {

        return;

    }


    resetAfterSave();

}


/* ==========================================================
   RENDER SAVED SCHEDULES
========================================================== */

function renderSavedSchedules() {

    const container =
        document.getElementById(
            "wtSavedSchedulesContainer"
        );


    if (!container) {

        return;

    }


    container.innerHTML = "";


    if (
        !wtSavedSchedules.length
    ) {

        container.innerHTML = `

            <div class="wt-saved-empty">

                <div>
                    <i class="fa-regular fa-folder-open"></i>
                </div>

                <strong>
                    No saved schedules
                </strong>

                <p>
                    Created schedules will appear here.
                </p>

            </div>

        `;

        return;

    }


    wtSavedSchedules.forEach(
        schedule => {

            container.appendChild(
                createSavedScheduleCard(
                    schedule
                )
            );

        }
    );

}


/* ==========================================================
   CREATE SAVED CARD
========================================================== */

// function createSavedScheduleCard(
//     schedule
// ) {

//     const card =
//         document.createElement(
//             "div"
//         );


//     card.className =
//         "wt-saved-card";


//     const hospital =
//         WT_DEMO_HOSPITALS.find(
//             item =>
//                 item.id ===
//                 schedule.hospital_id
//         );


//     const hospitalName =
//         hospital
//             ? hospital.name
//             : schedule.hospital_name ||
//               schedule.hospital_id;


//     const totalSlots =
//         schedule.days.reduce(
//             (total, day) => {

//                 return total +
//                     (
//                         day.day_off
//                             ? 0
//                             : day.slots.length
//                     );

//             },
//             0
//         );


//     const dayCount =
//         schedule.days.length;


//     card.innerHTML = `

//         <div class="wt-saved-main">

//             <div class="wt-saved-icon">

//                 <i class="fa-solid fa-hospital"></i>

//             </div>


//             <div class="wt-saved-info">

//                 <h3>
//                     ${escapeHtml(hospitalName)}
//                 </h3>

//                 <p>

//                     <i class="fa-regular fa-clock"></i>

//                     OPD:

//                     ${
//                         schedule.opd_booking_mode ===
//                         "24_hours"

//                             ? "24 Hours"

//                             : `
//                                 ${formatTime(
//                                     schedule.opd_booking_from
//                                 )}
//                                 -
//                                 ${formatTime(
//                                     schedule.opd_booking_to
//                                 )}
//                             `
//                     }

//                 </p>

//                 <p>

//                     <i class="fa-solid fa-person-circle-check"></i>

//                     Patient Arrival:

//                     ${
//                         schedule.patient_arrival_mode ===
//                         "right_time"

//                             ? "Right Time"

//                             : `
//                                 ${Number(
//                                     schedule.patient_arrival_before_minutes || 0
//                                 )}
//                                 min before
//                             `
//                     }

//                 </p>

//             </div>

//         </div>


//         <div class="wt-saved-stats">

//             <div>

//                 <strong>
//                     ${dayCount}
//                 </strong>

//                 <span>
//                     Days
//                 </span>

//             </div>


//             <div>

//                 <strong>
//                     ${totalSlots}
//                 </strong>

//                 <span>
//                     Shifts
//                 </span>

//             </div>

//         </div>


//         <div class="wt-saved-actions">

//             <button
//                 type="button"
//                 class="wt-view-btn"
//                 data-action="view"
//                 data-id="${schedule.id}"
//             >

//                 <i class="fa-regular fa-eye"></i>

//                 View

//             </button>


//             <button
//                 type="button"
//                 class="wt-edit-btn"
//                 data-action="edit"
//                 data-id="${schedule.id}"
//             >

//                 <i class="fa-solid fa-pen"></i>

//                 Edit

//             </button>


//             <button
//                 type="button"
//                 class="wt-delete-btn"
//                 data-action="delete"
//                 data-id="${schedule.id}"
//             >

//                 <i class="fa-solid fa-trash"></i>

//                 Delete

//             </button>

//         </div>

//     `;


//     card
//         .querySelectorAll(
//             "[data-action]"
//         )
//         .forEach(button => {

//             button.addEventListener(
//                 "click",
//                 () => {

//                     const action =
//                         button.dataset.action;

//                     const id =
//                         button.dataset.id;


//                     if (
//                         action === "view"
//                     ) {

//                         viewSchedule(id);

//                     }


//                     if (
//                         action === "edit"
//                     ) {

//                         editSchedule(id);

//                     }


//                     if (
//                         action === "delete"
//                     ) {

//                         deleteSchedule(id);

//                     }

//                 }
//             );

//         });


//     return card;

// }


/* ==========================================================
   CREATE SAVED SCHEDULE CARD
========================================================== */

function createSavedScheduleCard(schedule) {

    const card =
        document.createElement("div");


    card.className =
        "wt-saved-card";


    const hospital =
        WT_DEMO_HOSPITALS.find(
            item =>
                item.id ===
                schedule.hospital_id
        );


    const hospitalName =
        hospital
            ? hospital.name
            : schedule.hospital_name ||
              schedule.hospital_id;


    const totalSlots =
        schedule.days.reduce(
            (total, day) => {

                return total +
                    (
                        day.day_off
                            ? 0
                            : day.slots.length
                    );

            },
            0
        );


    const dayCount =
        schedule.days.length;


    /* ======================================================
       SHIFT SUMMARY
    ====================================================== */

    let shiftSummaryHTML = "";


    schedule.days.forEach(day => {

        if (day.day_off) {

            shiftSummaryHTML += `

                <div class="wt-saved-day-summary">

                    <div class="wt-saved-day-name">

                        <i class="fa-regular fa-calendar"></i>

                        ${escapeHtml(day.day)}

                    </div>

                    <span class="wt-saved-day-off">
                        Day Off
                    </span>

                </div>

            `;

            return;

        }


        day.slots.forEach((slot, index) => {

            const slotNumber =
                Number(slot.slot) ||
                (index + 1);


            const patients =
                Number(slot.patients || 0);


            const duration =
                formatPatientDuration(
                    slot.patient_duration_minutes
                );


            shiftSummaryHTML += `

                <div class="wt-saved-shift-summary">

                    <div class="wt-saved-shift-day">

                        <span>
                            ${escapeHtml(day.day)}
                        </span>

                        <strong>
                            Shift ${slotNumber}
                        </strong>

                    </div>


                    <div class="wt-saved-shift-time">

                        <i class="fa-regular fa-clock"></i>

                        ${formatTime(slot.from)}

                        <i class="fa-solid fa-arrow-right"></i>

                        ${formatTime(slot.to)}

                    </div>


                    <div class="wt-saved-shift-patients">

                        <span>

                            <i class="fa-solid fa-users"></i>

                            Patients

                        </span>

                        <strong>
                            ${patients}
                        </strong>

                    </div>


                    <div class="wt-saved-shift-duration">

                        <span>

                            <i class="fa-regular fa-clock"></i>

                            Time / Patient

                        </span>

                        <strong>
                            ${duration}
                        </strong>

                    </div>

                </div>

            `;

        });

    });


    card.innerHTML = `

        <div class="wt-saved-main">

            <div class="wt-saved-icon">

                <i class="fa-solid fa-hospital"></i>

            </div>


            <div class="wt-saved-info">

                <h3>
                    ${escapeHtml(hospitalName)}
                </h3>


                <p>

                    <i class="fa-regular fa-clock"></i>

                    OPD:

                    ${
                        schedule.opd_booking_mode ===
                        "24_hours"

                            ? "24 Hours"

                            : `
                                ${formatTime(
                                    schedule.opd_booking_from
                                )}
                                -
                                ${formatTime(
                                    schedule.opd_booking_to
                                )}
                            `
                    }

                </p>


                <p>

                    <i class="fa-solid fa-person-circle-check"></i>

                    Patient Arrival:

                    ${
                        schedule.patient_arrival_mode ===
                        "right_time"

                            ? "Right Time"

                            : `
                                ${Number(
                                    schedule.patient_arrival_before_minutes || 0
                                )}
                                min before
                            `
                    }

                </p>

            </div>

        </div>


        <div class="wt-saved-stats">

            <div>

                <strong>
                    ${dayCount}
                </strong>

                <span>
                    Days
                </span>

            </div>


            <div>

                <strong>
                    ${totalSlots}
                </strong>

                <span>
                    Shifts
                </span>

            </div>

        </div>


        <!-- ==================================================
             SHIFT DETAILS
        =================================================== -->

        <div class="wt-saved-shift-list">

            ${shiftSummaryHTML}

        </div>


        <div class="wt-saved-actions">

            <button
                type="button"
                class="wt-view-btn"
                data-action="view"
                data-id="${schedule.id}"
            >

                <i class="fa-regular fa-eye"></i>

                View

            </button>


            <button
                type="button"
                class="wt-edit-btn"
                data-action="edit"
                data-id="${schedule.id}"
            >

                <i class="fa-solid fa-pen"></i>

                Edit

            </button>


            <button
                type="button"
                class="wt-delete-btn"
                data-action="delete"
                data-id="${schedule.id}"
            >

                <i class="fa-solid fa-trash"></i>

                Delete

            </button>

        </div>

    `;


    /* ======================================================
       ACTION BUTTONS
    ====================================================== */

    card
        .querySelectorAll(
            "[data-action]"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    const action =
                        button.dataset.action;

                    const id =
                        button.dataset.id;


                    if (
                        action === "view"
                    ) {

                        viewSchedule(id);

                    }


                    if (
                        action === "edit"
                    ) {

                        editSchedule(id);

                    }


                    if (
                        action === "delete"
                    ) {

                        deleteSchedule(id);

                    }

                }
            );

        });


    return card;

}

/* ==========================================================
   EDIT COMPLETE SCHEDULE
========================================================== */

function editSchedule(id) {

    const schedule =
        wtSavedSchedules.find(
            item =>
                item.id === id
        );


    if (!schedule) {

        return;

    }


    /*
        Clone the object.

        This means changes are made in the editor
        first. The original saved schedule is not
        changed until Save Schedule is clicked.
    */

    wtCurrentSchedule =
        cloneObject(
            schedule
        );


    wtEditingScheduleId =
        schedule.id;


    const hospitalSelect =
        document.getElementById(
            "wtHospitalSelect"
        );


    hospitalSelect.value =
        schedule.hospital_id;


    /* ======================================================
   RESTORE OPD BOOKING MODE
====================================================== */

wtOpdBookingMode =
    schedule.opd_booking_mode ||
    "timed";


/* ======================================================
   RESTORE PATIENT ARRIVAL MODE
====================================================== */

wtPatientArrivalMode =
    schedule.patient_arrival_mode ||
    "advance";


wtPatientArrivalBeforeMinutes =
    Number(
        schedule.patient_arrival_before_minutes || 0
    );


const opdFrom =
    document.getElementById(
        "wtOpdFrom"
    );

const opdTo =
    document.getElementById(
        "wtOpdTo"
    );

const advanceMinutes =
    document.getElementById(
        "wtAdvanceMinutes"
    );

const hours24Button =
    document.getElementById(
        "wt24HoursButton"
    );

const rightTimeButton =
    document.getElementById(
        "wtRightTimeButton"
    );


/* ======================================================
   OPD TIMING
====================================================== */

if (
    wtOpdBookingMode ===
    "24_hours"
) {

    opdFrom.value =
        "";

    opdTo.value =
        "";

    opdFrom.disabled =
        true;

    opdTo.disabled =
        true;

    hours24Button.classList.add(
        "active"
    );

    hours24Button.innerHTML = `
        <i class="fa-solid fa-check"></i>
        24 Hrs
    `;

} else {

    opdFrom.value =
        schedule.opd_booking_from || "";

    opdTo.value =
        schedule.opd_booking_to || "";

    opdFrom.disabled =
        false;

    opdTo.disabled =
        false;

    hours24Button.classList.remove(
        "active"
    );

    hours24Button.innerHTML = `
        <i class="fa-regular fa-clock"></i>
        24 Hrs
    `;

}


/* ======================================================
   PATIENT ARRIVAL
====================================================== */

if (
    wtPatientArrivalMode ===
    "right_time"
) {

    advanceMinutes.value =
        "0";

    advanceMinutes.disabled =
        true;

    rightTimeButton.classList.add(
        "active"
    );

    rightTimeButton.innerHTML = `
        <i class="fa-solid fa-check"></i>
        Right Time
    `;

} else {

    advanceMinutes.value =
        wtPatientArrivalBeforeMinutes;

    advanceMinutes.disabled =
        false;

    rightTimeButton.classList.remove(
        "active"
    );

    rightTimeButton.innerHTML = `
        <i class="fa-solid fa-bullseye"></i>
        Right Time
    `;

}


    openBuilder();


    showAlert(
        "wtEntryMessage",
        "Edit mode enabled. You can edit or delete individual shifts and save the same schedule.",
        "info"
    );

}


/* ==========================================================
   VIEW SCHEDULE
========================================================== */

function viewSchedule(id) {

    const schedule =
        wtSavedSchedules.find(
            item =>
                item.id === id
        );


    if (!schedule) {

        return;

    }


    const hospital =
        WT_DEMO_HOSPITALS.find(
            item =>
                item.id ===
                schedule.hospital_id
        );


    const hospitalName =
        hospital
            ? hospital.name
            : schedule.hospital_name ||
              schedule.hospital_id;


    document.getElementById(
        "wtModalHospital"
    ).textContent =
        hospitalName;


    const modalOpd =
    document.getElementById(
        "wtModalOpd"
    );


const opdTimingText =
    schedule.opd_booking_mode ===
    "24_hours"

        ? "24 Hours"

        : `
            ${formatTime(
                schedule.opd_booking_from
            )}
            -
            ${formatTime(
                schedule.opd_booking_to
            )}
          `;


const patientArrivalText =
    schedule.patient_arrival_mode ===
    "right_time"

        ? "Right Time"

        : `
            ${Number(
                schedule.patient_arrival_before_minutes || 0
            )}
            minutes before
          `;


modalOpd.textContent =
    `OPD Booking: ${opdTimingText}
     | Patient Arrival: ${patientArrivalText}`;


    const content =
        document.getElementById(
            "wtModalContent"
        );


    content.innerHTML = "";


    schedule.days.forEach(
        dayData => {

            const dayBox =
                document.createElement(
                    "div"
                );


            dayBox.className =
                "wt-modal-day";


            if (dayData.day_off) {

                dayBox.innerHTML = `

                    <div class="wt-modal-day-head">

                        <strong>
                            ${escapeHtml(dayData.day)}
                        </strong>

                        <span class="wt-off-badge">
                            Day Off
                        </span>

                    </div>

                `;

            } else {

                let slotsHTML = "";


                dayData.slots.forEach(
                    (slot, index) => {

                        const slotNumber =
                            Number(slot.slot) ||
                            (index + 1);


                        slotsHTML += `

                            <div class="wt-modal-slot">

                                <span>
                                    Slot ${slotNumber}
                                </span>

                                <strong>
                                    ${formatTime(slot.from)}
                                    -
                                    ${formatTime(slot.to)}
                                </strong>

                                <small>
                                    ${escapeHtml(
                                        slot.description
                                    )}
                                </small>

                            </div>

                        `;

                    }
                );


                dayBox.innerHTML = `

                    <div class="wt-modal-day-head">

                        <strong>
                            ${escapeHtml(dayData.day)}
                        </strong>

                        <span>
                            ${dayData.slots.length} / 4 Shifts
                        </span>

                    </div>

                    <div class="wt-modal-slots">

                        ${slotsHTML}

                    </div>

                `;

            }


            content.appendChild(
                dayBox
            );

        }
    );


    document.getElementById(
        "wtViewModal"
    ).hidden = false;

}


/* ==========================================================
   CLOSE VIEW MODAL
========================================================== */

function closeViewModal() {

    document.getElementById(
        "wtViewModal"
    ).hidden = true;

}


/* ==========================================================
   DELETE COMPLETE SCHEDULE
========================================================== */

async function deleteSchedule(id) {

    const schedule =
        wtSavedSchedules.find(
            item =>
                item.id === id
        );


    if (!schedule) {

        return;

    }


    const firstConfirm =
        confirm(
            "Are you sure you want to delete this schedule?"
        );


    if (!firstConfirm) {

        return;

    }


    const secondConfirm =
        confirm(
            "This will permanently remove the complete OPD schedule. Continue?"
        );


    if (!secondConfirm) {

        return;

    }


    try {

        /*
            BACKEND:

            await fetch(
                `${WEEKLY_TIMINGS_API.schedules}/${id}`,
                {
                    method: "DELETE"
                }
            );
        */


        wtSavedSchedules =
            wtSavedSchedules.filter(
                item =>
                    item.id !== id
            );


        renderSavedSchedules();


        showSuccessMessage(
            "Schedule deleted successfully."
        );


    } catch (error) {

        console.error(error);

        alert(
            "Unable to delete schedule."
        );

    }

}


/* ==========================================================
   UPDATE TOTAL SLOT COUNT
========================================================== */

function updateTotalSlots() {

    const badge =
        document.getElementById(
            "wtTotalSlotsBadge"
        );


    if (
        !badge ||
        !wtCurrentSchedule
    ) {

        return;

    }


    let total = 0;


    wtCurrentSchedule.days.forEach(
        day => {

            if (!day.day_off) {

                total +=
                    day.slots.length;

            }

        }
    );


    badge.textContent =
        `${total} Slot${total !== 1 ? "s" : ""}`;

}


/* ==========================================================
   ALERT
========================================================== */

function showAlert(
    elementId,
    message,
    type
) {

    const element =
        document.getElementById(
            elementId
        );


    if (!element) {

        return;

    }


    element.hidden =
        false;


    element.className =
        `wt-alert wt-alert-${type}`;


    let icon =
        "fa-circle-info";


    if (type === "success") {

        icon =
            "fa-circle-check";

    }


    if (type === "error") {

        icon =
            "fa-circle-exclamation";

    }


    element.innerHTML = `

        <i class="fa-solid ${icon}"></i>

        <span>
            ${escapeHtml(message)}
        </span>

    `;

}


/* ==========================================================
   CLEAR ALERT
========================================================== */

function clearAlert(
    elementId
) {

    const element =
        document.getElementById(
            elementId
        );


    if (!element) {

        return;

    }


    element.hidden =
        true;


    element.innerHTML =
        "";

}


/* ==========================================================
   SUCCESS MESSAGE
========================================================== */

function showSuccessMessage(
    message
) {

    alert(message);

}


/* ==========================================================
   FORMAT TIME
========================================================== */

function formatTime(time) {

    if (!time) {
        return "--";
    }

    const parts = String(time).split(":");

    if (parts.length < 2) {
        return time;
    }

    const hours = String(parts[0]).padStart(2, "0");
    const minutes = String(parts[1]).padStart(2, "0");

    return `${hours}:${minutes}`;
}


/* ==========================================================
   GENERATE ID
========================================================== */

function generateId(prefix) {

    return (

        prefix +
        "_" +
        Date.now() +
        "_" +
        Math.random()
            .toString(36)
            .substring(2, 8)

    );

}


/* ==========================================================
   CLONE OBJECT
========================================================== */

function cloneObject(object) {

    return JSON.parse(
        JSON.stringify(object)
    );

}


/* ==========================================================
   ESCAPE HTML
========================================================== */

function escapeHtml(value) {

    if (
        value === null ||
        value === undefined
    ) {

        return "";

    }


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
/* ==========================================================
   UPDATE PATIENT DURATION PREVIEW
========================================================== */

function updatePatientDurationPreview() {

    const fromInput =
        document.getElementById(
            "wtSlotFrom"
        );

    const toInput =
        document.getElementById(
            "wtSlotTo"
        );

    const patientInput =
        document.getElementById(
            "wtPatientCount"
        );

    const preview =
        document.getElementById(
            "wtPatientDurationPreview"
        );


    if (
        !fromInput ||
        !toInput ||
        !patientInput ||
        !preview
    ) {

        return;

    }


    const from =
        fromInput.value;

    const to =
        toInput.value;

    const patients =
        Number(
            patientInput.value
        );


    if (
        !from ||
        !to ||
        !patients ||
        patients < 1
    ) {

        preview.textContent =
            "—";

        return;

    }


    if (from >= to) {

        preview.textContent =
            "—";

        return;

    }


    const duration =
        calculatePatientDuration(
            from,
            to,
            patients
        );


    preview.textContent =
        formatPatientDuration(
            duration
        );

}