<div class="section-card management-body-section">

    <!-- ======================================================
                    HEADER
    ======================================================= -->

    <div class="section-header">

        <div>

            <h2>
                <i class="fa-solid fa-people-group"></i>
                Management Body
            </h2>

            <p>
                Manage members of the Management Body and Consulting Body
                of your hospital.
            </p>

        </div>

    </div>


    <!-- ======================================================
                    MANAGEMENT BODY
    ======================================================= -->

    <div class="management-card">

        <div class="body-card-header">

            <div>

                <div class="body-icon management-icon">

                    <i class="fa-solid fa-building-columns"></i>

                </div>

                <div class="body-title">

                    <h3>
                        Management Body
                    </h3>

                    <p>
                        Add members responsible for hospital management.
                    </p>

                </div>

            </div>

            <button
                type="button"
                class="management-add-btn"
                id="addManagementMemberBtn">

                <i class="fa-solid fa-plus"></i>

                Add Member

            </button>

        </div>


        <div
            class="member-list"
            id="managementBodyList">

            <div class="empty-members">

                <i class="fa-solid fa-users-slash"></i>

                <h4>No members added</h4>

                <p>
                    Add a member to the Management Body.
                </p>

            </div>

        </div>

    </div>



    <!-- ======================================================
                    CONSULTING BODY
    ======================================================= -->

    <div class="management-card">

        <div class="body-card-header">

            <div>

                <div class="body-icon consulting-icon">

                    <i class="fa-solid fa-user-doctor"></i>

                </div>

                <div class="body-title">

                    <h3>
                        Consulting Body
                    </h3>

                    <p>
                        Add doctors, consultants and other consulting members.
                    </p>

                </div>

            </div>

            <button
                type="button"
                class="management-add-btn"
                id="addConsultingMemberBtn">

                <i class="fa-solid fa-plus"></i>

                Add Member

            </button>

        </div>


        <div
            class="member-list"
            id="consultingBodyList">

            <div class="empty-members">

                <i class="fa-solid fa-users-slash"></i>

                <h4>No members added</h4>

                <p>
                    Add a member to the Consulting Body.
                </p>

            </div>

        </div>

    </div>

</div>



<!-- ==========================================================
                    MEMBER MODAL
=========================================================== -->

<div
    class="management-modal"
    id="managementMemberModal"
    style="display:none;">

    <div class="management-modal-overlay"></div>


    <div class="management-modal-box">

        <button
            type="button"
            class="modal-close-btn"
            id="managementModalClose">

            <i class="fa-solid fa-xmark"></i>

        </button>


        <div class="modal-heading">

            <div class="modal-heading-icon">

                <i class="fa-solid fa-user-plus"></i>

            </div>

            <div>

                <h3 id="managementModalTitle">
                    Add Member
                </h3>

                <p>
                    Enter member name and designation.
                </p>

            </div>

        </div>


        <form id="managementMemberForm">

            <input
                type="hidden"
                id="managementMemberId"
                value="">


            <input
                type="hidden"
                id="managementMemberBody"
                value="">


            <div class="management-input-group">

                <label for="managementMemberName">

                    Member Name
                    <span>*</span>

                </label>

                <input
                    type="text"
                    id="managementMemberName"
                    placeholder="Enter member full name"
                    maxlength="150"
                    required>

            </div>


            <div class="management-input-group">

                <label for="managementMemberDesignation">

                    Designation
                    <span>*</span>

                </label>

                <input
                    type="text"
                    id="managementMemberDesignation"
                    placeholder="e.g. Chairman, Director, Consultant"
                    maxlength="150"
                    required>

            </div>


            <div class="management-modal-actions">

                <button
                    type="button"
                    class="management-cancel-btn"
                    id="managementModalCancel">

                    Cancel

                </button>

                <button
                    type="submit"
                    class="management-save-btn"
                    id="managementMemberSaveBtn">

                    <i class="fa-solid fa-floppy-disk"></i>

                    Save Member

                </button>

            </div>

        </form>

    </div>

</div>



<!-- ==========================================================
                MEMBERS VIEW / SUCCESS POPUP
=========================================================== -->

<div
    class="management-view-modal"
    id="managementViewModal"
    style="display:none;">

    <div class="management-view-overlay"></div>

    <div class="management-view-box">

        <button
            type="button"
            class="modal-close-btn"
            id="managementViewClose">

            <i class="fa-solid fa-xmark"></i>

        </button>


        <div class="modal-heading">

            <div class="modal-heading-icon">

                <i class="fa-solid fa-users"></i>

            </div>

            <div>

                <h3>
                    Body Members
                </h3>

                <p id="managementViewSubtitle">
                    Members
                </p>

            </div>

        </div>


        <div id="managementViewList"></div>
        <div class="management-view-actions">

                <button
                    type="button"
                    class="management-ok-btn"
                    id="managementViewOk">

                    <i class="fa-solid fa-check"></i>

                    OK

                </button>

            </div>

    </div>

</div>