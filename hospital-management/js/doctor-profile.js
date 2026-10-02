/* ==========================================================
            HOSPITAL MANAGEMENT
            DOCTOR PROFILE JAVASCRIPT
========================================================== */


/* ==========================================================
                    INITIALIZE PROFILE
========================================================== */

function initDoctorProfile(){

    console.log(
        "Doctor Profile Section Loaded"
    );


    /*
    BACKEND INTEGRATION:

    Replace the mock profile below with:

    fetch("/api/hospital-management/my-profile")

    The authenticated doctor should be returned
    by the backend session/token.
    */


    loadDoctorProfile();

}


/* ==========================================================
                    LOAD PROFILE
========================================================== */

function loadDoctorProfile(){

    /*
    ======================================================
                    TEMPORARY MOCK DATA
    ======================================================
    */

    const doctor = {

        choice_id:
            "CH-10001",

        first_name:
            "Rahul",

        middle_name:
            "Mahesh",

        last_name:
            "Sharma",

        full_name:
            "Dr. Rahul Mahesh Sharma",

        gender:
            "Male",

        dob:
            "15 March 1985",

        aadhaar:
            "123456789012",

        current_address:
            "123, Medical Campus Road, Near Central Hospital, Nagpur, Maharashtra, India - 440001",

        languages: [
            "English",
            "Hindi",
            "Marathi"
        ],

        pan: {

            number:
                "ABCDE1234F",

            image:
                ""

        },

        qualifications: [

            {
                qualification:
                    "SSC",

                university:
                    "Maharashtra State Board",

                year:
                    "2004"
            },

            {
                qualification:
                    "HSC",

                university:
                    "Maharashtra State Board",

                year:
                    "2006"
            },

            {
                qualification:
                    "MBBS",

                university:
                    "Maharashtra University of Health Sciences",

                year:
                    "2014"
            },

            {
                qualification:
                    "MD - Medicine",

                university:
                    "Maharashtra University of Health Sciences",

                year:
                    "2017"
            }

        ],

        certificates: [

            "Medical Registration Certificate",

            "Internship Certificate",

            "Additional Medical Certificate"

        ],

        profession: {

            category:
                "Medical",

            main:
                "Physician",

            sub:
                "General Medicine"

        },

        schedule: [

            {
                day:
                    "Monday",

                from:
                    "09:00 AM",

                to:
                    "01:00 PM",

                description:
                    "Morning OPD"

            },

            {
                day:
                    "Tuesday",

                from:
                    "09:00 AM",

                to:
                    "01:00 PM",

                description:
                    "Morning OPD"

            },

            {
                day:
                    "Wednesday",

                from:
                    "10:00 AM",

                to:
                    "02:00 PM",

                description:
                    "General Consultation"

            }

        ],

        experience: [

            {
                description:
                    "Internship - Government Medical Hospital",

                location:
                    "India / Nagpur",

                from:
                    "2008",

                to:
                    "2009"

            },

            {
                description:
                    "Resident Doctor - ABC Hospital",

                location:
                    "India / Mumbai",

                from:
                    "2009",

                to:
                    "2012"

            },

            {
                description:
                    "Consultant Physician - XYZ Hospital",

                location:
                    "India / Pune",

                from:
                    "2012",

                to:
                    "2018"

            },

            {
                description:
                    "Senior Consultant - City Medical Centre",

                location:
                    "India / Nagpur",

                from:
                    "2018",

                to:
                    "Present"

            }

        ]

    };


    populateDoctorProfile(
        doctor
    );

}


/* ==========================================================
                    POPULATE PROFILE
========================================================== */

function populateDoctorProfile(
    doctor
){

    setProfileText(
        "doctorProfileName",
        doctor.full_name
    );


    setProfileText(
        "doctorProfileProfession",
        doctor.profession.main
    );


    setProfileText(
        "doctorProfileChoiceId",
        doctor.choice_id
    );


    setProfileText(
        "doctorFirstName",
        doctor.first_name
    );


    setProfileText(
        "doctorMiddleName",
        doctor.middle_name
    );


    setProfileText(
        "doctorLastName",
        doctor.last_name
    );


    setProfileText(
        "doctorGender",
        doctor.gender
    );


    setProfileText(
        "doctorDob",
        doctor.dob
    );


    setProfileText(
        "doctorAadhaar",
        maskDoctorAadhaar(
            doctor.aadhaar
        )
    );


    setProfileText(
        "doctorAddress",
        doctor.current_address
    );


    setProfileText(
        "doctorPanNumber",
        doctor.pan.number
    );


    setProfileText(
        "doctorProfessionCategory",
        doctor.profession.category
    );


    setProfileText(
        "doctorMainProfession",
        doctor.profession.main
    );


    setProfileText(
        "doctorSubProfession",
        doctor.profession.sub
    );


    renderLanguages(
        doctor.languages
    );


    renderQualifications(
        doctor.qualifications
    );


    renderCertificates(
        doctor.certificates
    );


    renderSchedule(
        doctor.schedule
    );


    renderExperience(
        doctor.experience
    );

}


/* ==========================================================
                    LANGUAGES
========================================================== */

function renderLanguages(
    languages
){

    const container =
        document.getElementById(
            "doctorLanguages"
        );


    if(!container){

        return;

    }


    container.innerHTML = "";


    if(
        !languages ||
        languages.length === 0
    ){

        container.innerHTML =
            `<span class="hm-profile-empty">
                No languages available
            </span>`;

        return;

    }


    languages.forEach(
        function(language){

            const tag =
                document.createElement("span");


            tag.className =
                "hm-profile-language";


            tag.textContent =
                language;


            container.appendChild(
                tag
            );

        }
    );

}


/* ==========================================================
                    QUALIFICATIONS
========================================================== */

function renderQualifications(
    qualifications
){

    const tbody =
        document.getElementById(
            "doctorQualificationTable"
        );


    if(!tbody){

        return;

    }


    tbody.innerHTML = "";


    if(
        !qualifications ||
        qualifications.length === 0
    ){

        tbody.innerHTML = `
            <tr>
                <td
                    colspan="5"
                    class="hm-profile-empty-row"
                >
                    No qualification records available.
                </td>
            </tr>
        `;

        return;

    }


    qualifications.forEach(
        function(item, index){

            const row =
                document.createElement("tr");


            row.innerHTML = `

                <td>
                    ${index + 1}
                </td>

                <td>
                    <strong>
                        ${escapeProfileHtml(
                            item.qualification
                        )}
                    </strong>
                </td>

                <td>
                    ${escapeProfileHtml(
                        item.university
                    )}
                </td>

                <td>
                    ${escapeProfileHtml(
                        item.year
                    )}
                </td>

                <td>

                    <button
                        type="button"
                        class="hm-profile-view-button"
                    >

                        <i class="fa-regular fa-eye"></i>

                        View

                    </button>

                </td>

            `;


            tbody.appendChild(
                row
            );

        }
    );

}


/* ==========================================================
                    CERTIFICATES
========================================================== */

function renderCertificates(
    certificates
){

    const container =
        document.getElementById(
            "doctorCertificates"
        );


    if(!container){

        return;

    }


    container.innerHTML = "";


    if(
        !certificates ||
        certificates.length === 0
    ){

        container.innerHTML = `
            <div class="hm-profile-empty">
                No certificates available.
            </div>
        `;

        return;

    }


    certificates.forEach(
        function(certificate){

            const card =
                document.createElement("div");


            card.className =
                "hm-profile-certificate-card";


            card.innerHTML = `

                <div class="hm-profile-certificate-icon">

                    <i class="fa-solid fa-certificate"></i>

                </div>

                <strong>
                    ${escapeProfileHtml(
                        certificate
                    )}
                </strong>

                <button
                    type="button"
                    class="hm-profile-view-button"
                >

                    <i class="fa-regular fa-eye"></i>

                    View Certificate

                </button>

            `;


            container.appendChild(
                card
            );

        }
    );

}


/* ==========================================================
                    SCHEDULE
========================================================== */

function renderSchedule(
    schedule
){

    const tbody =
        document.getElementById(
            "doctorScheduleTable"
        );


    if(!tbody){

        return;

    }


    tbody.innerHTML = "";


    if(
        !schedule ||
        schedule.length === 0
    ){

        tbody.innerHTML = `
            <tr>
                <td
                    colspan="5"
                    class="hm-profile-empty-row"
                >
                    No schedule records available.
                </td>
            </tr>
        `;

        return;

    }


    schedule.forEach(
        function(item, index){

            const row =
                document.createElement("tr");


            row.innerHTML = `

                <td>
                    ${index + 1}
                </td>

                <td>
                    <strong>
                        ${escapeProfileHtml(
                            item.day
                        )}
                    </strong>
                </td>

                <td>
                    ${escapeProfileHtml(
                        item.from
                    )}
                </td>

                <td>
                    ${escapeProfileHtml(
                        item.to
                    )}
                </td>

                <td>
                    ${escapeProfileHtml(
                        item.description
                    )}
                </td>

            `;


            tbody.appendChild(
                row
            );

        }
    );

}


/* ==========================================================
                    EXPERIENCE
========================================================== */

function renderExperience(
    experience
){

    const tbody =
        document.getElementById(
            "doctorExperienceTable"
        );


    if(!tbody){

        return;

    }


    tbody.innerHTML = "";


    if(
        !experience ||
        experience.length === 0
    ){

        tbody.innerHTML = `
            <tr>
                <td
                    colspan="5"
                    class="hm-profile-empty-row"
                >
                    No experience records available.
                </td>
            </tr>
        `;

        return;

    }


    experience.forEach(
        function(item, index){

            const row =
                document.createElement("tr");


            row.innerHTML = `

                <td>
                    ${index + 1}
                </td>

                <td>
                    <strong>
                        ${escapeProfileHtml(
                            item.description
                        )}
                    </strong>
                </td>

                <td>
                    ${escapeProfileHtml(
                        item.location
                    )}
                </td>

                <td>
                    ${escapeProfileHtml(
                        item.from
                    )}
                </td>

                <td>
                    ${escapeProfileHtml(
                        item.to
                    )}
                </td>

            `;


            tbody.appendChild(
                row
            );

        }
    );

}


/* ==========================================================
                    AADHAAR MASK
========================================================== */

function maskDoctorAadhaar(
    aadhaar
){

    if(!aadhaar){

        return "—";

    }


    const value =
        String(aadhaar)
            .replace(/\s/g, "");


    if(
        value.length < 4
    ){

        return "XXXX XXXX XXXX";

    }


    return (
        "XXXX XXXX " +
        value.slice(-4)
    );

}


/* ==========================================================
                    SAFE TEXT
========================================================== */

function setProfileText(
    id,
    value
){

    const element =
        document.getElementById(id);


    if(!element){

        return;

    }


    element.textContent =
        value || "—";

}


/* ==========================================================
                    HTML ESCAPE
========================================================== */

function escapeProfileHtml(
    value
){

    if(
        value === null ||
        value === undefined
    ){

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