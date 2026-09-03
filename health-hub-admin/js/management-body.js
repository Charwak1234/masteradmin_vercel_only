/* ==========================================================
                    MANAGEMENT BODY
========================================================== */

/*
==========================================================
BACKEND INTEGRATION NOTE
==========================================================

This section is currently frontend-only.

There is NO backend API/database connected yet.

Backend developer should later replace the
frontend storage functions with the actual API calls.

RECOMMENDED BACKEND STRUCTURE:

GET
/api/hospital/management-body

POST
/api/hospital/management-body

PUT
/api/hospital/management-body/{id}

DELETE
/api/hospital/management-body/{id}


Expected member object:

{
    id: 1,
    body_type: "management",
    member_name: "Dr. ABC",
    designation: "Chairman"
}

body_type values:

"management"
"consulting"

The hospital/admin identity must be obtained
from the authenticated session/token on the backend.

The frontend must NOT send hospital/admin IDs manually
if authentication already identifies the logged-in admin.

==========================================================
*/


/* ==========================================================
                    FRONTEND STATE
========================================================== */

let managementBodyMembers = [];

let consultingBodyMembers = [];

let managementEditingId = null;

let consultingEditingId = null;


/* ==========================================================
                    TEMPORARY FRONTEND STORAGE
========================================================== */

/*
    TEMPORARY ONLY

    This uses sessionStorage so the frontend can be tested
    without a backend/database.

    Backend developer will remove this section and connect
    the functions to the real API/database.
*/

const MANAGEMENT_STORAGE_KEY =
    "hospital_management_body";

const CONSULTING_STORAGE_KEY =
    "hospital_consulting_body";


/* ==========================================================
                    INITIALIZE
========================================================== */

async function initializeManagementBody(){

    const section =
        document.querySelector(
            ".management-body-section"
        );

    if(!section){

        return;

    }

    initializeManagementBodyEvents();

    loadManagementBody();

}


/* ==========================================================
                INITIALIZE EVENTS
========================================================== */

function initializeManagementBodyEvents(){

    const managementAddBtn =
        document.getElementById(
            "addManagementMemberBtn"
        );

    const consultingAddBtn =
        document.getElementById(
            "addConsultingMemberBtn"
        );

    const form =
        document.getElementById(
            "managementMemberForm"
        );

    const closeBtn =
        document.getElementById(
            "managementModalClose"
        );

    const cancelBtn =
        document.getElementById(
            "managementModalCancel"
        );

    const viewCloseBtn =
        document.getElementById(
            "managementViewClose"
        );
    const viewOkBtn =
        document.getElementById(
        "managementViewOk"
        );


    /* ==========================================
                ADD MANAGEMENT
    ========================================== */

    if(managementAddBtn){

        managementAddBtn.addEventListener(
            "click",
            function(){

                openManagementMemberModal(
                    "management"
                );

            }
        );

    }


    /* ==========================================
                ADD CONSULTING
    ========================================== */

    if(consultingAddBtn){

        consultingAddBtn.addEventListener(
            "click",
            function(){

                openManagementMemberModal(
                    "consulting"
                );

            }
        );

    }


    /* ==========================================
                    FORM
    ========================================== */

    if(form){

        form.addEventListener(
            "submit",
            saveManagementMember
        );

    }


    /* ==========================================
                    CLOSE
    ========================================== */

    if(closeBtn){

        closeBtn.addEventListener(
            "click",
            closeManagementMemberModal
        );

    }


    /* ==========================================
                    CANCEL
    ========================================== */

    if(cancelBtn){

        cancelBtn.addEventListener(
            "click",
            closeManagementMemberModal
        );

    }


    /* ==========================================
                    VIEW CLOSE
    ========================================== */

    if(viewCloseBtn){

        viewCloseBtn.addEventListener(
            "click",
            closeManagementViewModal
        );

    }

    if(viewOkBtn){

    viewOkBtn.addEventListener(
        "click",
        closeManagementViewModal
    );

}


    /* ==========================================
                MODAL OVERLAY
    ========================================== */

    const modalOverlay =
        document.querySelector(
            ".management-modal-overlay"
        );

    if(modalOverlay){

        modalOverlay.addEventListener(
            "click",
            closeManagementMemberModal
        );

    }


    const viewOverlay =
        document.querySelector(
            ".management-view-overlay"
        );

    if(viewOverlay){

        viewOverlay.addEventListener(
            "click",
            closeManagementViewModal
        );

    }


    /* ==========================================
                    ESCAPE KEY
    ========================================== */

    document.addEventListener(
        "keydown",
        function(event){

            if(event.key === "Escape"){

                closeManagementMemberModal();

                closeManagementViewModal();

            }

        }
    );

}


/* ==========================================================
                    LOAD DATA
========================================================== */

function loadManagementBody(){

    try{

        const managementData =
            sessionStorage.getItem(
                MANAGEMENT_STORAGE_KEY
            );

        const consultingData =
            sessionStorage.getItem(
                CONSULTING_STORAGE_KEY
            );


        managementBodyMembers =
            managementData
            ?
            JSON.parse(managementData)
            :
            [];


        consultingBodyMembers =
            consultingData
            ?
            JSON.parse(consultingData)
            :
            [];


        renderManagementBody();

        renderConsultingBody();

    }
    catch(error){

        console.error(
            "Management Body Frontend Load Error:",
            error
        );

        managementBodyMembers = [];

        consultingBodyMembers = [];

        renderManagementBody();

        renderConsultingBody();

    }

}


/* ==========================================================
                    SAVE FRONTEND DATA
========================================================== */

function saveFrontendData(){

    sessionStorage.setItem(
        MANAGEMENT_STORAGE_KEY,
        JSON.stringify(
            managementBodyMembers
        )
    );


    sessionStorage.setItem(
        CONSULTING_STORAGE_KEY,
        JSON.stringify(
            consultingBodyMembers
        )
    );

}


/* ==========================================================
                RENDER MANAGEMENT BODY
========================================================== */

function renderManagementBody(){

    const container =
        document.getElementById(
            "managementBodyList"
        );


    if(!container){

        return;

    }


    if(!managementBodyMembers.length){

        container.innerHTML =
            emptyMemberHTML(
                "Add a member to the Management Body."
            );

        return;

    }


    container.innerHTML =
        managementBodyMembers
            .map(
                function(member,index){

                    return memberRowHTML(
                        member,
                        index,
                        "management"
                    );

                }
            )
            .join("");


    attachMemberActions();

}


/* ==========================================================
                RENDER CONSULTING BODY
========================================================== */

function renderConsultingBody(){

    const container =
        document.getElementById(
            "consultingBodyList"
        );


    if(!container){

        return;

    }


    if(!consultingBodyMembers.length){

        container.innerHTML =
            emptyMemberHTML(
                "Add a member to the Consulting Body."
            );

        return;

    }


    container.innerHTML =
        consultingBodyMembers
            .map(
                function(member,index){

                    return memberRowHTML(
                        member,
                        index,
                        "consulting"
                    );

                }
            )
            .join("");


    attachMemberActions();

}


/* ==========================================================
                    EMPTY STATE
========================================================== */

function emptyMemberHTML(message){

    return `

        <div class="empty-members">

            <i class="fa-solid fa-users-slash"></i>

            <h4>
                No members added
            </h4>

            <p>
                ${escapeHTML(message)}
            </p>

        </div>

    `;

}


/* ==========================================================
                    MEMBER ROW
========================================================== */

function memberRowHTML(
    member,
    index,
    bodyType
){

    return `

        <div
            class="member-row"
            data-member-id="${escapeHTML(member.id)}">

            <div class="member-number">

                ${index + 1}

            </div>


            <div class="member-info">

                <span class="member-label">
                    Member Name
                </span>

                <div class="member-name">

                    ${escapeHTML(
                        member.member_name || ""
                    )}

                </div>

            </div>


            <div class="member-info designation-column">

                <span class="member-label">
                    Designation
                </span>

                <div class="member-designation">

                    ${escapeHTML(
                        member.designation || ""
                    )}

                </div>

            </div>


            <div class="member-actions">

                <button
                    type="button"
                    class="member-action-btn edit"
                    data-action="edit"
                    data-id="${escapeHTML(member.id)}"
                    data-body="${bodyType}"
                    title="Edit">

                    <i class="fa-solid fa-pen"></i>

                </button>


                <button
                    type="button"
                    class="member-action-btn delete"
                    data-action="delete"
                    data-id="${escapeHTML(member.id)}"
                    data-body="${bodyType}"
                    title="Delete">

                    <i class="fa-solid fa-trash"></i>

                </button>

            </div>

        </div>

    `;

}


/* ==========================================================
                    ATTACH ACTIONS
========================================================== */

function attachMemberActions(){

    document
        .querySelectorAll(
            ".member-action-btn"
        )
        .forEach(
            function(button){

                button.addEventListener(
                    "click",
                    function(){

                        const action =
                            button.dataset.action;

                        const id =
                            button.dataset.id;

                        const body =
                            button.dataset.body;


                        if(action === "edit"){

                            editManagementMember(
                                id,
                                body
                            );

                        }


                        if(action === "delete"){

                            deleteManagementMember(
                                id,
                                body
                            );

                        }

                    }
                );

            }
        );

}


/* ==========================================================
                OPEN ADD MEMBER MODAL
========================================================== */

function openManagementMemberModal(
    bodyType
){

    const modal =
        document.getElementById(
            "managementMemberModal"
        );

    const title =
        document.getElementById(
            "managementModalTitle"
        );

    const idField =
        document.getElementById(
            "managementMemberId"
        );

    const bodyField =
        document.getElementById(
            "managementMemberBody"
        );

    const nameField =
        document.getElementById(
            "managementMemberName"
        );

    const designationField =
        document.getElementById(
            "managementMemberDesignation"
        );


    if(
        !modal ||
        !title ||
        !idField ||
        !bodyField ||
        !nameField ||
        !designationField
    ){

        return;

    }


    idField.value = "";

    bodyField.value = bodyType;

    nameField.value = "";

    designationField.value = "";


    managementEditingId = null;

    consultingEditingId = null;


    title.innerText =
        bodyType === "management"
        ?
        "Add Management Body Member"
        :
        "Add Consulting Body Member";


    modal.style.display = "flex";


    setTimeout(
        function(){

            nameField.focus();

        },
        100
    );

}


/* ==========================================================
                    EDIT MEMBER
========================================================== */

function editManagementMember(
    id,
    bodyType
){

    const members =
        bodyType === "management"
        ?
        managementBodyMembers
        :
        consultingBodyMembers;


    const member =
        members.find(
            function(item){

                return String(item.id) === String(id);

            }
        );


    if(!member){

        alert(
            "Member record could not be found."
        );

        return;

    }


    const modal =
        document.getElementById(
            "managementMemberModal"
        );

    const title =
        document.getElementById(
            "managementModalTitle"
        );


    document.getElementById(
        "managementMemberId"
    ).value = member.id;


    document.getElementById(
        "managementMemberBody"
    ).value = bodyType;


    document.getElementById(
        "managementMemberName"
    ).value =
        member.member_name || "";


    document.getElementById(
        "managementMemberDesignation"
    ).value =
        member.designation || "";


    if(bodyType === "management"){

        managementEditingId = member.id;

    }
    else{

        consultingEditingId = member.id;

    }


    title.innerText =
        bodyType === "management"
        ?
        "Edit Management Body Member"
        :
        "Edit Consulting Body Member";


    modal.style.display = "flex";


    setTimeout(
        function(){

            document
                .getElementById(
                    "managementMemberName"
                )
                .focus();

        },
        100
    );

}


/* ==========================================================
                CLOSE MEMBER MODAL
========================================================== */

function closeManagementMemberModal(){

    const modal =
        document.getElementById(
            "managementMemberModal"
        );


    if(modal){

        modal.style.display = "none";

    }


    managementEditingId = null;

    consultingEditingId = null;

}


/* ==========================================================
                    SAVE MEMBER
========================================================== */

async function saveManagementMember(event){

    event.preventDefault();


    const id =
        document.getElementById(
            "managementMemberId"
        ).value.trim();


    const bodyType =
        document.getElementById(
            "managementMemberBody"
        ).value.trim();


    const memberName =
        document.getElementById(
            "managementMemberName"
        ).value.trim();


    const designation =
        document.getElementById(
            "managementMemberDesignation"
        ).value.trim();


    /* ==========================================
                    VALIDATION
    ========================================== */

    if(!memberName){

        alert(
            "Please enter member name."
        );

        return;

    }


    if(!designation){

        alert(
            "Please enter designation."
        );

        return;

    }


    if(
        bodyType !== "management" &&
        bodyType !== "consulting"
    ){

        alert(
            "Invalid body type."
        );

        return;

    }


    const saveButton =
        document.getElementById(
            "managementMemberSaveBtn"
        );


    const originalHTML =
        saveButton
        ?
        saveButton.innerHTML
        :
        "";


    if(saveButton){

        saveButton.disabled = true;

        saveButton.innerHTML = `

            <i class="fa-solid fa-spinner fa-spin"></i>

            Saving...

        `;

    }


    try{

        /* ==========================================
                CREATE MEMBER
        ========================================== */

        if(!id){

            const newMember = {

                id:
                    Date.now().toString(),

                body_type:
                    bodyType,

                member_name:
                    memberName,

                designation:
                    designation

            };


            if(bodyType === "management"){

                managementBodyMembers.push(
                    newMember
                );

            }
            else{

                consultingBodyMembers.push(
                    newMember
                );

            }

        }


        /* ==========================================
                UPDATE MEMBER
        ========================================== */

        else{

            const members =
                bodyType === "management"
                ?
                managementBodyMembers
                :
                consultingBodyMembers;


            const member =
                members.find(
                    function(item){

                        return String(item.id) === String(id);

                    }
                );


            if(!member){

                throw new Error(
                    "Member record could not be found."
                );

            }


            member.member_name =
                memberName;

            member.designation =
                designation;

        }


        /* ==========================================
                TEMPORARY SAVE
        ========================================== */

        saveFrontendData();


        renderManagementBody();

        renderConsultingBody();


        closeManagementMemberModal();


        /* ==========================================
                SUCCESS POPUP
        ========================================== */

        openManagementViewModal(
            bodyType
        );

    }
    catch(error){

        console.error(
            "Management Body Save Error:",
            error
        );

        alert(
            error.message ||
            "Unable to save member."
        );

    }
    finally{

        if(saveButton){

            saveButton.disabled = false;

            saveButton.innerHTML =
                originalHTML;

        }

    }

}


/* ==========================================================
                    DELETE MEMBER
========================================================== */

function deleteManagementMember(
    id,
    bodyType
){

    const members =
        bodyType === "management"
        ?
        managementBodyMembers
        :
        consultingBodyMembers;


    const member =
        members.find(
            function(item){

                return String(item.id) === String(id);

            }
        );


    if(!member){

        return;

    }


    const confirmed =
        confirm(
            `Are you sure you want to delete "${member.member_name}"?`
        );


    if(!confirmed){

        return;

    }


    const index =
        members.findIndex(
            function(item){

                return String(item.id) === String(id);

            }
        );


    if(index === -1){

        return;

    }


    members.splice(
        index,
        1
    );


    saveFrontendData();


    renderManagementBody();

    renderConsultingBody();


    openManagementViewModal(
        bodyType
    );

}


/* ==========================================================
                    VIEW POPUP
========================================================== */

function openManagementViewModal(
    bodyType
){

    const modal =
        document.getElementById(
            "managementViewModal"
        );

    const list =
        document.getElementById(
            "managementViewList"
        );

    const subtitle =
        document.getElementById(
            "managementViewSubtitle"
        );


    if(!modal || !list || !subtitle){

        return;

    }


    const members =
        bodyType === "management"
        ?
        managementBodyMembers
        :
        consultingBodyMembers;


    const bodyName =
        bodyType === "management"
        ?
        "Management Body"
        :
        "Consulting Body";


    subtitle.innerText =
        `${bodyName} — ${members.length} member(s)`;


    if(!members.length){

        list.innerHTML = `

            <div class="empty-members">

                <i class="fa-solid fa-users-slash"></i>

                <h4>
                    No members added
                </h4>

                <p>
                    This body currently has no members.
                </p>

            </div>

        `;

    }
    else{

        list.innerHTML =
            members
                .map(
                    function(member){

                        return `

                            <div class="management-view-member">

                                <div>

                                    <div class="management-view-member-name">

                                        ${escapeHTML(
                                            member.member_name || ""
                                        )}

                                    </div>

                                    <div class="management-view-member-designation">

                                        ${escapeHTML(
                                            member.designation || ""
                                        )}

                                    </div>

                                </div>

                            </div>

                        `;

                    }
                )
                .join("");

    }


    modal.style.display = "flex";

}


/* ==========================================================
                CLOSE VIEW POPUP
========================================================== */

function closeManagementViewModal(){

    const modal =
        document.getElementById(
            "managementViewModal"
        );


    if(modal){

        modal.style.display = "none";

    }

}


/* ==========================================================
                    HTML ESCAPE
========================================================== */

function escapeHTML(value){

    return String(value ?? "")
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