<!-- ==========================================================
                POLICE STATION SECTION
========================================================== -->

<div class="section-card police-section">

    <!-- ==========================================
                    HEADER
    ========================================== -->

    <div class="section-header">

        <h2>
            Police Stations
        </h2>

        <p>
            Select police stations that will be associated with this hospital.
        </p>

    </div>


    <!-- ==========================================
                    SEARCH
    ========================================== -->

    <div class="police-search-row">

        <div class="police-field">

            <label for="policeState">
                State
            </label>

            <select id="policeState">

                <option value="">
                    Select State
                </option>

            </select>

        </div>


        <button
            type="button"
            id="policeSearchBtn"
            class="primary-btn">

            <i class="fa-solid fa-magnifying-glass"></i>

            Search

        </button>

    </div>


    <!-- ==========================================
                POLICE STATION TABLE
    ========================================== -->

    <div
        class="police-table-wrapper"
        id="policeTableWrapper">

        <table class="police-table">

            <thead>

                <tr>

                    <th>
                        Sr No
                    </th>

                    <th>
                        State
                    </th>

                    <th>
                        District
                    </th>

                    <th>
                        City/Taluka
                    </th>

                    <th>
                        Village/Town
                    </th>

                    <th>
                        Name Of PS
                    </th>

                    <th>
                        Address Of PS
                    </th>

                    <th>
                        Pin Code
                    </th>

                    <th>
                        Address Map Link
                    </th>

                    <th>
                        Area Of PS
                    </th>

                    <th>
                        Mobile
                    </th>

                    <th>
                        Telephone
                    </th>

                </tr>

            </thead>


            <tbody id="policeTableBody">

                <tr class="police-empty-row">

                    <td colspan="12">

                        Select a state and click Search.

                    </td>

                </tr>

            </tbody>

        </table>

    </div>


    <!-- ==========================================
                SELECTED COUNT
    ========================================== -->

    <div class="police-selection-info">

        <span id="policeSelectedCount">

            0 police stations selected

        </span>

    </div>

</div>


<!-- ==========================================================
                    SEPARATOR
========================================================== -->

<div class="section-separator"></div>
<!-- ==========================================================
                FIRE BRIGADE SECTION
========================================================== -->

<div class="section-card fire-brigade-section">

    <!-- ==========================================
                    HEADER
    ========================================== -->

    <div class="section-header">

        <h2>
            Fire Brigade
        </h2>

        <p>
            Select fire brigade stations that will be associated with this hospital.
        </p>

    </div>


    <!-- ==========================================
                    SEARCH
    ========================================== -->

    <div class="fire-brigade-search-row">

        <!-- STATE -->

        <div class="fire-brigade-field">

            <label for="fireBrigadeState">
                State
            </label>

            <select id="fireBrigadeState">

                <option value="">
                    Select State
                </option>

            </select>

        </div>


        <!-- DISTRICT -->

        <div class="fire-brigade-field">

            <label for="fireBrigadeDistrict">
                District
            </label>

            <select id="fireBrigadeDistrict">

                <option value="">
                    Select District
                </option>

            </select>

        </div>


        <!-- TALUKA -->

        <div class="fire-brigade-field">

            <label for="fireBrigadeTaluka">
                Taluka
            </label>

            <select id="fireBrigadeTaluka">

                <option value="">
                    Select Taluka
                </option>

            </select>

        </div>


        <!-- VILLAGE -->

        <div
            class="fire-brigade-field"
            id="fireBrigadeVillageField"
            style="display:none;">

            <label for="fireBrigadeVillage">
                Village
            </label>

            <select id="fireBrigadeVillage">

                <option value="">
                    Select Village
                </option>

            </select>

        </div>


        <!-- SEARCH BUTTON -->

        <button
            type="button"
            id="fireBrigadeSearchBtn"
            class="primary-btn">

            <i class="fa-solid fa-magnifying-glass"></i>

            Search

        </button>

    </div>


    <!-- ==========================================
                FIRE BRIGADE TABLE
    ========================================== -->

    <div
        class="fire-brigade-table-wrapper"
        id="fireBrigadeTableWrapper">

        <table class="fire-brigade-table">

            <thead>

                <tr>

                    <th>
                        Sr No
                    </th>

                    <th>
                        State
                    </th>

                    <th>
                        District
                    </th>

                    <th>
                        Taluka
                    </th>

                    <th>
                        Village/Town
                    </th>

                    <th>
                        Name Of Fire Brigade
                    </th>

                    <th>
                        Address
                    </th>

                    <th>
                        Pin Code
                    </th>

                    <th>
                        Address Map Link
                    </th>

                    <th>
                        Area
                    </th>

                    <th>
                        Mobile
                    </th>

                    <th>
                        Telephone
                    </th>

                </tr>

            </thead>


            <tbody id="fireBrigadeTableBody">

                <tr class="fire-brigade-empty-row">

                    <td colspan="12">

                        Select location and click Search.

                    </td>

                </tr>

            </tbody>

        </table>

    </div>


    <!-- ==========================================
                SELECTED COUNT
    ========================================== -->

    <div class="fire-brigade-selection-info">

        <span id="fireBrigadeSelectedCount">

            0 fire brigade stations selected

        </span>

    </div>

</div>


<!-- ==========================================================
                    SEPARATOR
========================================================== -->

<div class="section-separator"></div>

<!-- ==========================================================
                VALIDATION WARNING POPUP
========================================================== -->

<div
    class="validation-popup-overlay"
    id="validationPopup"
    style="display:none;">

    <div class="validation-popup">

        <div class="validation-popup-icon">

            <i class="fa-solid fa-triangle-exclamation"></i>

        </div>

        <h3 id="validationPopupTitle">
            Selection Required
        </h3>

        <p id="validationPopupMessage">
            Please complete the required selection.
        </p>

        <button
            type="button"
            id="validationPopupOkBtn"
            class="primary-btn">

            OK

        </button>

    </div>

</div>
<!-- ==========================================================
                EXISTING EMERGENCY SECTION
========================================================== -->

<div class="section-card emergency-section">

    <!-- ==========================================
                    HEADER
    ========================================== -->

    <div class="section-header">

        <h2>

            Emergency Contacts

        </h2>

        <p>

            Add emergency contact numbers that will be displayed to users during emergency situations.

        </p>

    </div>


    <!-- ==========================================
                    POPUP
    ========================================== -->

    <div
        class="emergency-popup-overlay"
        id="emergencyPopup">

        <div class="emergency-popup">

            <div class="popup-icon">

                <i class="fa-solid fa-triangle-exclamation"></i>

            </div>


            <h3>

                Emergency Information

            </h3>


            <p>

                Please fill the Emergency section carefully.

                These emergency contact numbers will be displayed to users whenever required.

            </p>


            <button
                id="popupOkBtn"
                class="primary-btn">

                OK

            </button>

        </div>

    </div>


    <!-- ==========================================
                    FORM
    ========================================== -->

    <form
        id="emergencyForm"
        style="display:none;">

        <div class="emergency-table">


            <!-- ======================================
                        AMBULANCE
            ======================================= -->

            <div class="emergency-row">

                <label>

                    Ambulance

                </label>

                <input
                    type="text"
                    id="ambulance"
                    placeholder="108">

            </div>


            <!-- ======================================
                    HOSPITAL EMERGENCY DESK
            ======================================= -->

            <div class="emergency-row">

                <label>

                    Hospital Emergency Desk

                </label>

                <input
                    type="text"
                    id="hospitalEmergencyDesk"
                    placeholder="Emergency Number">

            </div>


            <!-- ======================================
                        RECEPTION
            ======================================= -->

            <div class="emergency-row">

                <label>

                    Reception

                </label>

                <input
                    type="text"
                    id="reception"
                    placeholder="Reception Number">

            </div>


            <!-- ======================================
                        BLOOD BANK
            ======================================= -->

            <div class="emergency-row">

                <label>

                    Blood Bank

                </label>

                <input
                    type="text"
                    id="bloodBank"
                    placeholder="Blood Bank Number">

            </div>


            <!-- ======================================
                            ICU
            ======================================= -->

            <div class="emergency-row">

                <label>

                    ICU

                </label>

                <input
                    type="text"
                    id="icu"
                    placeholder="ICU Number">

            </div>


            <!-- ======================================
                        PHARMACY
            ======================================= -->

            <div class="emergency-row">

                <label>

                    Pharmacy

                </label>

                <input
                    type="text"
                    id="pharmacy"
                    placeholder="Pharmacy Number">

            </div>


            <!-- ======================================
                        POLICE
            ======================================= -->

            <div class="emergency-row">

                <label>

                    Police

                </label>

                <input
                    type="text"
                    id="police"
                    placeholder="100">

            </div>


            <!-- ======================================
                    FIRE BRIGADE
            ======================================= -->

            <div class="emergency-row">

                <label>

                    Fire Brigade

                </label>

                <input
                    type="text"
                    id="fireBrigade"
                    placeholder="101">

            </div>


            <!-- ======================================
                    WOMEN HELPLINE
            ======================================= -->

            <div class="emergency-row">

                <label>

                    Women Helpline

                </label>

                <input
                    type="text"
                    id="womenHelpline"
                    placeholder="1091">

            </div>


            <!-- ======================================
                    CHILD HELPLINE
            ======================================= -->

            <div class="emergency-row">

                <label>

                    Child Helpline

                </label>

                <input
                    type="text"
                    id="childHelpline"
                    placeholder="1098">

            </div>


            <!-- ======================================
                DISASTER MANAGEMENT
            ======================================= -->

            <div class="emergency-row">

                <label>

                    Disaster Management

                </label>

                <input
                    type="text"
                    id="disasterManagement"
                    placeholder="1078">

            </div>


        </div>


        <!-- ==========================================
                    SAVE BUTTON
        ========================================== -->

        <div class="button-row">

            <button
                type="submit"
                class="primary-btn">

                <i class="fa-solid fa-floppy-disk"></i>

                Save Emergency Contacts

            </button>

        </div>

    </form>

</div>