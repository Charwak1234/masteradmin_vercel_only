function initializeAddDoctor() {

    console.log("Add Doctor Section Loaded");

    const searchButton = document.getElementById("searchDoctorBtn");
    const choiceIdInput = document.getElementById("doctorChoiceId");

    const doctorProfile = document.getElementById("doctorProfile");
    const searchStatus = document.getElementById("doctorSearchStatus");

    if (!searchButton || !choiceIdInput) {
        console.error("Add Doctor section elements not found.");
        return;
    }


    /* =========================================================
       SEARCH DOCTOR
    ========================================================== */

    searchButton.addEventListener("click", function () {

        const choiceId = choiceIdInput.value.trim();

        if (!choiceId) {

            showSearchStatus(
                "Please enter a Choice ID.",
                "error"
            );

            return;
        }


        searchDoctor(choiceId);

    });


    /* =========================================================
       ENTER KEY SEARCH
    ========================================================== */

    choiceIdInput.addEventListener("keydown", function (event) {

        if (event.key === "Enter") {

            event.preventDefault();

            searchButton.click();

        }

    });


    /* =========================================================
       ADD DOCTOR BUTTONS
    ========================================================== */

    const addDoctorBtn = document.getElementById("addDoctorBtn");
    const addDoctorBottomBtn = document.getElementById("addDoctorBottomBtn");


    if (addDoctorBtn) {

        addDoctorBtn.addEventListener("click", addDoctor);

    }


    if (addDoctorBottomBtn) {

        addDoctorBottomBtn.addEventListener("click", addDoctor);

    }

}


function searchDoctor(choiceId) {

    const searchButton =
        document.getElementById("searchDoctorBtn");

    const doctorProfile =
        document.getElementById("doctorProfile");


    /* ---------------------------------------------------------
       Hide previous profile while searching
    --------------------------------------------------------- */

    if (doctorProfile) {

        doctorProfile.style.display = "none";

    }


    currentDoctor = null;


    showSearchStatus(
        "Searching for doctor information...",
        "loading"
    );


    searchButton.disabled = true;


    setTimeout(function () {

        const doctor =
            getMockDoctor(choiceId);


        searchButton.disabled = false;


        if (!doctor) {

            showSearchStatus(
                "No doctor was found with this Choice ID.",
                "error"
            );

            return;

        }


        currentDoctor = doctor;


        populateDoctorProfile(doctor);


        doctorProfile.style.display = "block";


        showSearchStatus(
            "Doctor information retrieved successfully.",
            "success"
        );


        doctorProfile.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });


    }, 800);

}


/* =============================================================
   POPULATE DOCTOR PROFILE
============================================================= */

function populateDoctorProfile(doctor) {


    /* ---------------------------------------------------------
       Header
    --------------------------------------------------------- */

    setText(
        "profileDoctorName",
        doctor.full_name
    );

    setText(
        "profileChoiceId",
        doctor.choice_id
    );


    /* ---------------------------------------------------------
       Personal Information
    --------------------------------------------------------- */

    setText(
        "doctorFirstName",
        doctor.first_name
    );

    setText(
        "doctorMiddleName",
        doctor.middle_name
    );

    setText(
        "doctorLastName",
        doctor.last_name
    );

    setText(
        "doctorGender",
        doctor.gender
    );

    setText(
        "doctorDob",
        doctor.dob
    );

    setText(
        "doctorAadhaar",
        maskAadhaar(doctor.aadhaar)
    );


    /* ---------------------------------------------------------
       Languages
    --------------------------------------------------------- */

    populateLanguages(
        doctor.languages
    );


    /* ---------------------------------------------------------
       Address
    --------------------------------------------------------- */

    setText(
        "doctorAddress",
        doctor.current_address
    );


    /* ---------------------------------------------------------
       PAN
    --------------------------------------------------------- */

    setText(
        "doctorPanNumber",
        doctor.pan.number
    );


    const panImage = document.getElementById("doctorPanImage");
    const panPlaceholder = document.getElementById("panImagePlaceholder");


    if (doctor.pan.image) {

        panImage.src = doctor.pan.image;
        panImage.style.display = "block";

        panPlaceholder.style.display = "none";

    } else {

        panImage.style.display = "none";

        panPlaceholder.style.display = "flex";

    }


    /* ---------------------------------------------------------
       Qualifications
    --------------------------------------------------------- */

    populateQualifications(
        doctor.qualifications
    );


    /* ---------------------------------------------------------
       Certificates
    --------------------------------------------------------- */

    populateCertificates(
        doctor.certificates
    );


    /* ---------------------------------------------------------
       Profession
    --------------------------------------------------------- */

    setText(
        "professionCategory",
        doctor.profession.category
    );

    setText(
        "mainProfession",
        doctor.profession.main
    );

    setText(
        "subProfession",
        doctor.profession.sub
    );


    /* ---------------------------------------------------------
       Schedule
    --------------------------------------------------------- */

    populateSchedule(
        doctor.schedule
    );


    /* ---------------------------------------------------------
       Experience
    --------------------------------------------------------- */

    populateExperience(
        doctor.experience
    );

}


/* =============================================================
   LANGUAGES
============================================================= */

function populateLanguages(languages) {

    const container =
        document.getElementById("doctorLanguages");


    container.innerHTML = "";


    if (!languages || languages.length === 0) {

        container.innerHTML =
            '<span class="empty-value">No languages available</span>';

        return;

    }


    languages.forEach(function (language) {

        const tag =
            document.createElement("span");

        tag.className =
            "language-tag";

        tag.textContent =
            language;

        container.appendChild(tag);

    });

}


/* =============================================================
   QUALIFICATIONS
============================================================= */

function populateQualifications(qualifications) {

    const container =
        document.getElementById("qualificationList");


    container.innerHTML = "";


    if (!qualifications || qualifications.length === 0) {

        container.innerHTML = `
            <div class="empty-section">
                <i class="fa-solid fa-graduation-cap"></i>
                <span>No qualification records available.</span>
            </div>
        `;

        return;

    }


    qualifications.forEach(function (qualification) {

        const row =
            document.createElement("div");

        row.className =
            "qualification-row";


        row.innerHTML = `

            <div class="qualification-icon">

                <i class="fa-solid fa-graduation-cap"></i>

            </div>


            <div class="qualification-content">

                <strong>
                    ${escapeHtml(qualification.name)}
                </strong>

                <span>
                    ${escapeHtml(qualification.details || "Qualification document")}
                </span>

            </div>


            <button
                type="button"
                class="document-view-btn">

                <i class="fa-solid fa-eye"></i>

                View

            </button>

        `;


        container.appendChild(row);

    });

}


/* =============================================================
   CERTIFICATES
============================================================= */

function populateCertificates(certificates) {

    const container =
        document.getElementById("certificateList");


    container.innerHTML = "";


    if (!certificates || certificates.length === 0) {

        container.innerHTML = `
            <div class="empty-section">
                <i class="fa-solid fa-certificate"></i>
                <span>No certificate records available.</span>
            </div>
        `;

        return;

    }


    certificates.forEach(function (certificate) {

        const row =
            document.createElement("div");

        row.className =
            "certificate-row";


        row.innerHTML = `

            <div class="certificate-icon">

                <i class="fa-solid fa-file-circle-check"></i>

            </div>


            <div class="certificate-content">

                <strong>
                    ${escapeHtml(certificate.name)}
                </strong>

                <span>
                    Certificate document
                </span>

            </div>


            <button
                type="button"
                class="document-view-btn">

                <i class="fa-solid fa-eye"></i>

                View Document

            </button>

        `;


        container.appendChild(row);

    });

}


/* =============================================================
   SCHEDULE
============================================================= */

function populateSchedule(schedule) {

    const tbody =
        document.getElementById("scheduleTableBody");


    tbody.innerHTML = "";


    /*
     * Always reserve space for 10 schedule entries.
     */

    for (let i = 0; i < 10; i++) {

        const item =
            schedule[i];


        const row =
            document.createElement("tr");


        if (item) {

            row.innerHTML = `

                <td>
                    <strong>
                        ${escapeHtml(item.day)}
                    </strong>
                </td>

                <td>
                    ${escapeHtml(item.from)}
                </td>

                <td>
                    ${escapeHtml(item.to)}
                </td>

                <td>
                    ${escapeHtml(item.description)}
                </td>

            `;

        } else {

            row.className =
                "empty-table-row";


            row.innerHTML = `

                <td>
                    —
                </td>

                <td>
                    —
                </td>

                <td>
                    —
                </td>

                <td>
                    No schedule added
                </td>

            `;

        }


        tbody.appendChild(row);

    }

}


/* =============================================================
   EXPERIENCE
============================================================= */

function populateExperience(experience) {

    const tbody =
        document.getElementById("experienceTableBody");


    tbody.innerHTML = "";


    if (!experience || experience.length === 0) {

        const row =
            document.createElement("tr");


        row.innerHTML = `

            <td colspan="4" class="table-empty-message">

                <i class="fa-solid fa-briefcase"></i>

                No experience records available.

            </td>

        `;


        tbody.appendChild(row);

        return;

    }


    experience.forEach(function (item) {

        const row =
            document.createElement("tr");


        row.innerHTML = `

            <td>
                <strong>
                    ${escapeHtml(item.description)}
                </strong>
            </td>

            <td>
                ${escapeHtml(item.location)}
            </td>

            <td>
                ${escapeHtml(item.from)}
            </td>

            <td>
                ${escapeHtml(item.to)}
            </td>

        `;


        tbody.appendChild(row);

    });

}


/* =============================================================
   ADD DOCTOR
============================================================= */

/* =============================================================
   ADDED DOCTORS STATE
============================================================= */

/* =============================================================
   ADD DOCTOR STATE
============================================================= */

let addedDoctors = [];

let currentDoctor = null;


/* =============================================================
   ADD DOCTOR
============================================================= */

/* =============================================================
   ADD DOCTOR
============================================================= */

function addDoctor() {

    const doctor = getDoctorCurrentlyDisplayed();


    if (!doctor) {

        showDoctorModal(
            "Doctor Not Found",
            "Please search for a doctor before adding.",
            "warning"
        );

        return;

    }


    const choiceId = doctor.choice_id;


    /* ---------------------------------------------------------
       Prevent duplicate doctor
    --------------------------------------------------------- */

    const alreadyAdded = addedDoctors.some(function (item) {

        return item.choice_id === choiceId;

    });


    if (alreadyAdded) {

        showDoctorModal(
            "Doctor Already Added",
            "This doctor is already associated with this hospital.",
            "warning"
        );

        return;

    }


    /* ---------------------------------------------------------
       Add doctor
    --------------------------------------------------------- */

    addedDoctors.push(doctor);


    /* ---------------------------------------------------------
       Render table
    --------------------------------------------------------- */

    renderAddedDoctors();


    /* ---------------------------------------------------------
       Hide current profile
    --------------------------------------------------------- */

    const doctorProfile =
        document.getElementById("doctorProfile");


    if (doctorProfile) {

        doctorProfile.style.display = "none";

    }


    /* ---------------------------------------------------------
       Clear current doctor
    --------------------------------------------------------- */

    currentDoctor = null;


    /* ---------------------------------------------------------
       Clear search field
    --------------------------------------------------------- */

    const choiceIdInput =
        document.getElementById("doctorChoiceId");


    if (choiceIdInput) {

        choiceIdInput.value = "";

        choiceIdInput.focus();

    }


    /* ---------------------------------------------------------
       Success popup
    --------------------------------------------------------- */

    showDoctorModal(
        "Doctor Added Successfully",
        doctor.full_name +
        " has been successfully added to your hospital.",
        "success"
    );

}

/* =============================================================
   GET CURRENTLY DISPLAYED DOCTOR
============================================================= */

// function getDoctorCurrentlyDisplayed() {

//     const choiceId =
//         document.getElementById("profileChoiceId").textContent.trim();


//     const firstName =
//         document.getElementById("doctorFirstName").textContent.trim();


//     const middleName =
//         document.getElementById("doctorMiddleName").textContent.trim();


//     const lastName =
//         document.getElementById("doctorLastName").textContent.trim();


//     const gender =
//         document.getElementById("doctorGender").textContent.trim();


//     const dob =
//         document.getElementById("doctorDob").textContent.trim();


//     const aadhaar =
//         document.getElementById("doctorAadhaar").textContent.trim();


//     const profession =
//         document.getElementById("mainProfession").textContent.trim();


//     const doctor = {

//         choice_id: choiceId,

//         first_name: firstName,

//         middle_name: middleName,

//         last_name: lastName,

//         full_name:
//             document.getElementById("profileDoctorName").textContent.trim(),

//         gender: gender,

//         dob: dob,

//         aadhaar: aadhaar,

//         designation:
//             profession,

//         mobile:
//             "9876543210"

//     };


//     return doctor;

// }
function getDoctorCurrentlyDisplayed() {

    return currentDoctor;

}


/* =============================================================
   SEARCH STATUS
============================================================= */

function showSearchStatus(message, type) {

    const status =
        document.getElementById("doctorSearchStatus");


    status.style.display =
        "flex";


    status.className =
        "doctor-search-status " + type;


    let icon = "fa-circle-info";


    if (type === "success") {

        icon = "fa-circle-check";

    }

    if (type === "error") {

        icon = "fa-circle-exclamation";

    }

    if (type === "loading") {

        icon = "fa-spinner fa-spin";

    }


    status.innerHTML = `

        <i class="fa-solid ${icon}"></i>

        <span>
            ${message}
        </span>

    `;

}


/* =============================================================
   SET TEXT SAFELY
============================================================= */

function setText(id, value) {

    const element =
        document.getElementById(id);


    if (!element) {
        return;
    }


    element.textContent =
        value || "—";

}


/* =============================================================
   MASK AADHAAR
============================================================= */

function maskAadhaar(aadhaar) {

    if (!aadhaar) {
        return "—";
    }


    const value =
        String(aadhaar).replace(/\s/g, "");


    if (value.length < 4) {
        return "XXXX XXXX XXXX";
    }


    const lastFour =
        value.slice(-4);


    return `XXXX XXXX ${lastFour}`;

}


/* =============================================================
   HTML ESCAPE
============================================================= */

function escapeHtml(value) {

    if (value === null || value === undefined) {
        return "";
    }


    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

}


/* =============================================================
   TEMPORARY MOCK DATA
============================================================= */

function getMockDoctor(choiceId) {

    return {

        choice_id: choiceId,

        first_name: "Rahul",

        middle_name: "Mahesh",

        last_name: "Sharma",

        full_name: "Dr. Rahul Mahesh Sharma",

        gender: "Male",

        dob: "15 March 1985",

        aadhaar: "123456789012",

        languages: [
            "English",
            "Hindi",
            "Marathi"
        ],

        current_address:
            "123, Medical Campus Road, Near Central Hospital, Nagpur, Maharashtra, India - 440001",

        pan: {

            number: "ABCDE1234F",

            image: ""

        },


        qualifications: [

            {
                name: "SSC",
                details: "Secondary School Certificate"
            },

            {
                name: "HSC",
                details: "Higher Secondary Certificate"
            },

            {
                name: "MBBS",
                details: "Bachelor of Medicine and Bachelor of Surgery"
            },

            {
                name: "MD",
                details: "Doctor of Medicine"
            }

        ],


        certificates: [

            {
                name: "Medical Registration Certificate"
            },

            {
                name: "Internship Certificate"
            },

            {
                name: "Additional Medical Certificate"
            }

        ],


        profession: {

            category: "Medical",

            main: "Physician",

            sub: "General Medicine"

        },


        schedule: [

            {
                day: "Monday",
                from: "09:00 AM",
                to: "01:00 PM",
                description: "Morning OPD"
            },

            {
                day: "Tuesday",
                from: "09:00 AM",
                to: "01:00 PM",
                description: "Morning OPD"
            },

            {
                day: "Wednesday",
                from: "10:00 AM",
                to: "02:00 PM",
                description: "General Consultation"
            },

            {
                day: "Thursday",
                from: "04:00 PM",
                to: "08:00 PM",
                description: "Evening OPD"
            },

            {
                day: "Friday",
                from: "09:00 AM",
                to: "01:00 PM",
                description: "Morning OPD"
            },

            {
                day: "Saturday",
                from: "10:00 AM",
                to: "01:00 PM",
                description: "Consultation"
            }

        ],


        experience: [

            {
                description: "Internship - Government Medical Hospital",
                location: "India / Nagpur",
                from: "2008",
                to: "2009"
            },

            {
                description: "Resident Doctor - ABC Hospital",
                location: "India / Mumbai",
                from: "2009",
                to: "2012"
            },

            {
                description: "Consultant Physician - XYZ Hospital",
                location: "India / Pune",
                from: "2012",
                to: "2018"
            },

            {
                description: "Senior Consultant - City Medical Centre",
                location: "India / Nagpur",
                from: "2018",
                to: "Present"
            }

        ]

    };

}


/* =============================================================
   RENDER ADDED DOCTORS
============================================================= */

function renderAddedDoctors() {

    const section =
        document.getElementById("addedDoctorsSection");

    const tbody =
        document.getElementById("addedDoctorsTableBody");

    const count =
        document.getElementById("addedDoctorsCount");


    if (!section || !tbody) {

        return;

    }


    tbody.innerHTML = "";


    if (count) {

        count.textContent =
            addedDoctors.length;

    }


    if (addedDoctors.length === 0) {

        section.style.display = "none";

        return;

    }


    section.style.display = "block";


    addedDoctors.forEach(function (doctor, index) {

        const row =
            document.createElement("tr");


        row.innerHTML = `

            <td>
                <strong>
                    ${escapeHtml(doctor.first_name)}
                </strong>
            </td>

            <td>
                <strong>
                    ${escapeHtml(doctor.last_name)}
                </strong>
            </td>

            <td>
                ${escapeHtml(doctor.mobile || "—")}
            </td>

            <td>
                <span class="choice-id-badge">
                    ${escapeHtml(doctor.choice_id)}
                </span>
            </td>

            <td>
                ${escapeHtml(
                    maskAadhaar(doctor.aadhaar)
                )}
            </td>

            <td>
                ${escapeHtml(
                    doctor.profession?.main || "—"
                )}
            </td>

            <td>

                <button
                    type="button"
                    class="doctor-delete-btn"
                    data-index="${index}">

                    <i class="fa-solid fa-trash"></i>

                    Delete

                </button>

            </td>

        `;


        tbody.appendChild(row);

    });


    /* ---------------------------------------------------------
       Delete events
    --------------------------------------------------------- */

    tbody
        .querySelectorAll(".doctor-delete-btn")
        .forEach(function (button) {

            button.addEventListener(
                "click",
                function () {

                    const index =
                        Number(this.dataset.index);

                    confirmDeleteDoctor(index);

                }
            );

        });

}
/* =============================================================
   CONFIRM DELETE DOCTOR
============================================================= */

function confirmDeleteDoctor(index) {

    const doctor =
        addedDoctors[index];

    if (!doctor) {

        return;

    }

    showDoctorDeleteModal(
        doctor,
        index
    );

}


/* =============================================================
   DELETE DOCTOR
============================================================= */

function deleteDoctor(index) {

    if (
        index < 0 ||
        index >= addedDoctors.length
    ) {

        return;

    }


    const doctor =
        addedDoctors[index];


    /* ---------------------------------------------------------
       Remove doctor
    --------------------------------------------------------- */

    addedDoctors.splice(index, 1);


    /* ---------------------------------------------------------
       Refresh table
    --------------------------------------------------------- */

    renderAddedDoctors();


    /* ---------------------------------------------------------
       Close confirmation modal
    --------------------------------------------------------- */

    closeDoctorModal();


    /* ---------------------------------------------------------
       Show success message
    --------------------------------------------------------- */

    showDoctorModal(
        "Doctor Removed",
        doctor.full_name +
        " has been removed from this hospital.",
        "success"
    );

}
/* =============================================================
   SHOW SUCCESS / INFORMATION MODAL
============================================================= */

function showDoctorModal(title, message, type) {

    const modal =
        document.getElementById("doctorActionModal");


    const icon =
        document.getElementById("doctorModalIcon");


    const titleElement =
        document.getElementById("doctorModalTitle");


    const messageElement =
        document.getElementById("doctorModalMessage");


    const buttons =
        document.getElementById("doctorModalButtons");


    if (!modal) {

        return;

    }


    titleElement.textContent =
        title;


    messageElement.textContent =
        message;


    icon.className =
        "doctor-modal-icon " + type;


    if (type === "success") {

        icon.innerHTML =
            '<i class="fa-solid fa-check"></i>';

    }
    else if (type === "warning") {

        icon.innerHTML =
            '<i class="fa-solid fa-triangle-exclamation"></i>';

    }
    else {

        icon.innerHTML =
            '<i class="fa-solid fa-circle-info"></i>';

    }


    buttons.innerHTML = `

        <button
            type="button"
            class="doctor-modal-btn primary"
            id="doctorModalConfirmBtn">

            OK

        </button>

    `;


    modal.style.display =
        "flex";


    document
        .getElementById("doctorModalConfirmBtn")
        .addEventListener(
            "click",
            closeDoctorModal
        );

}


/* =============================================================
   SHOW DELETE CONFIRMATION
============================================================= */

function showDoctorDeleteModal(doctor, index) {

    const modal =
        document.getElementById("doctorActionModal");


    const icon =
        document.getElementById("doctorModalIcon");


    const titleElement =
        document.getElementById("doctorModalTitle");


    const messageElement =
        document.getElementById("doctorModalMessage");


    const buttons =
        document.getElementById("doctorModalButtons");


    icon.className =
        "doctor-modal-icon danger";


    icon.innerHTML =
        '<i class="fa-solid fa-trash"></i>';


    titleElement.textContent =
        "Remove Doctor?";


    messageElement.textContent =
        "Are you sure you want to remove " +
        doctor.full_name +
        " from this hospital? You can add this doctor again in the future.";


    buttons.innerHTML = `

        <button
            type="button"
            class="doctor-modal-btn secondary"
            id="cancelDeleteDoctorBtn">

            Cancel

        </button>


        <button
            type="button"
            class="doctor-modal-btn danger"
            id="confirmDeleteDoctorBtn">

            <i class="fa-solid fa-trash"></i>

            Delete Doctor

        </button>

    `;


    modal.style.display =
        "flex";


    document
        .getElementById("cancelDeleteDoctorBtn")
        .addEventListener(
            "click",
            closeDoctorModal
        );


    document
        .getElementById("confirmDeleteDoctorBtn")
        .addEventListener(
            "click",
            function () {

                deleteDoctor(index);

            }
        );

}


/* =============================================================
   CLOSE MODAL
============================================================= */

function closeDoctorModal() {

    const modal =
        document.getElementById("doctorActionModal");


    if (modal) {

        modal.style.display =
            "none";

    }

}

