<!-- ==========================================================
     WEEKLY TIMINGS
     Hospital Management
========================================================== -->

<div class="wt-shell" id="weeklyTimingsPage">

    <!-- ======================================================
         HERO
    ======================================================= -->

    <div class="wt-hero">

        <div class="wt-hero-icon">
            <i class="fa-solid fa-calendar-days"></i>
        </div>

        <div class="wt-hero-content">

            <span class="wt-eyebrow">
                DOCTOR SCHEDULE
            </span>

            <h1>
                Weekly Timings
            </h1>

            <p>
                Create and manage your OPD schedule in a simple and organized way.
            </p>

        </div>

    </div>


    <!-- ======================================================
         CREATE SCHEDULE
    ======================================================= -->

    <section class="wt-card wt-setup-card" id="wtSetupCard">

        <div class="wt-card-heading">

            <div class="wt-heading-icon">
                <i class="fa-solid fa-hospital"></i>
            </div>

            <div>

                <h2>
                    Create OPD Schedule
                </h2>

                <p>
                    Select your hospital and enter the overall OPD booking timing.
                </p>

            </div>

        </div>


        <div class="wt-setup-grid">

            <!-- ==================================================
                HOSPITAL
            =================================================== -->

            <div class="wt-field wt-field-wide">

                <label for="wtHospitalSelect">
                    Hospital Name
                    <span>*</span>
                </label>

                <select id="wtHospitalSelect">

                    <option value="">
                        Select Hospital
                    </option>

                </select>

            </div>


            <!-- ==================================================
                OPD FROM
            =================================================== -->

            <div class="wt-field">

                <label for="wtOpdFrom">
                    Open/Allowed Booking Time From
                    <span>*</span>
                </label>

                <input
                    type="time"
                    id="wtOpdFrom"
                >

            </div>


            <!-- ==================================================
                OPD TO
            =================================================== -->

            <div class="wt-field">

                <label for="wtOpdTo">
                    Open/Allowed Booking Time To
                    <span>*</span>
                </label>

                <input
                    type="time"
                    id="wtOpdTo"
                >

            </div>


            <!-- ==================================================
                24 HOURS
            =================================================== -->

            <div class="wt-field wt-setup-option-field">

                <label>
                    OPD Booking Availability
                </label>

                <button
                    type="button"
                    class="wt-option-btn"
                    id="wt24HoursButton"
                >

                    <i class="fa-regular fa-clock"></i>

                    24 Hrs

                </button>

                <small class="wt-field-help">
                    Select this if OPD booking is available for 24 hours.
                </small>

            </div>


            <!-- ==================================================
                PATIENT ARRIVAL TIME
            =================================================== -->

            <div class="wt-field wt-patient-arrival-field">

                <label for="wtAdvanceMinutes">

                    Patient should come before OPD

                    <span>*</span>

                </label>

                <div class="wt-arrival-control">

                    <input
                        type="number"
                        id="wtAdvanceMinutes"
                        min="1"
                        max="20"
                        step="1"
                        value="1"
                        placeholder="Minutes"
                    >

                    <span class="wt-minutes-label">
                        minutes before
                    </span>

                    <button
                        type="button"
                        class="wt-option-btn"
                        id="wtRightTimeButton"
                    >

                        <i class="fa-solid fa-bullseye"></i>

                        Right Time

                    </button>

                </div>

                <small class="wt-field-help">
                    Enter 1 to 20 minutes, or select Right Time.
                </small>

            </div>

        </div>


        <div
            class="wt-alert"
            id="wtSetupMessage"
            hidden
        ></div>


        <div class="wt-setup-footer">

            <button
                type="button"
                class="wt-primary-btn"
                id="wtCreateScheduleButton"
            >

                <i class="fa-solid fa-plus"></i>

                Create Schedule

            </button>

        </div>

    </section>


    <!-- ======================================================
         SCHEDULE BUILDER
    ======================================================= -->

    <section
        class="wt-card wt-builder-card"
        id="wtBuilderCard"
        hidden
    >

        <!-- Builder Header -->

        <div class="wt-builder-header">

            <div>

                <div class="wt-section-label">
                    SCHEDULE BUILDER
                </div>

                <h2 id="wtBuilderHospital">
                    Hospital
                </h2>

                <div class="wt-opd-summary">

                    <span>
                        <i class="fa-regular fa-clock"></i>
                        OPD Booking Timing
                    </span>

                    <strong id="wtBuilderOpdTiming">
                        --
                    </strong>

                </div>

            </div>


            <button
                type="button"
                class="wt-outline-btn"
                id="wtBackToSetupButton"
            >

                <i class="fa-solid fa-arrow-left"></i>

                Change Details

            </button>

        </div>


        <!-- ==================================================
             ADD SLOT
        =================================================== -->

        <div class="wt-entry-panel">

            <div class="wt-entry-title">

                <div class="wt-entry-icon">
                    <i class="fa-solid fa-clock"></i>
                </div>

                <div>

                    <h3>
                        Add Time Shift
                    </h3>

                    <p>
                        Add up to 4 shift for each day according to the doctor's schedule.
                    </p>

                </div>

            </div>


            <div class="wt-entry-grid">

                <!-- DAY -->

                <div class="wt-field">

                    <label for="wtDaySelect">
                        Day
                        <span>*</span>
                    </label>

                    <select id="wtDaySelect">

                        <option value="">
                            Select Day
                        </option>

                    </select>

                </div>
<div class="wt-field wt-slot-field">

    <label for="wtSlotSelect">
        Shift
        <span>*</span>
    </label>
                    <select id="wtSlotSelect">
                        <option value="">Select Shift</option>
                        <option value="1">Shift 1</option>
                        <option value="2">Shift 2</option>
                        <option value="3">Shift 3</option>
                        <option value="4">Shift 4</option>
                    </select>
                </div>


                <!-- FROM -->

                <div class="wt-field">

                    <label for="wtSlotFrom">
                        From
                        <span>*</span>
                    </label>

                    <input
                        type="time"
                        id="wtSlotFrom"
                    >

                </div>


                <!-- TO -->

                <div class="wt-field">

                    <label for="wtSlotTo">
                        To
                        <span>*</span>
                    </label>

                    <input
                        type="time"
                        id="wtSlotTo"
                    >

                </div>

                <!-- PATIENT COUNT -->

                <div class="wt-field wt-patient-count-field">

                    <label for="wtPatientCount">
                        Number of Patients
                        <span>*</span>
                    </label>

                    <input
                        type="number"
                        id="wtPatientCount"
                        min="1"
                        step="1"
                        placeholder="Enter number of patients"
                    >

                    <!-- <small class="wt-field-help">
                        Enter the maximum number of patients for this shift.
                    </small> -->

                </div>

                <!-- TIME PER PATIENT -->

                <div class="wt-patient-duration-preview">

                    <div class="wt-patient-duration-icon">
                        <i class="fa-regular fa-clock"></i>
                    </div>

                    <div class="wt-patient-duration-info">

                        <span>
                            Time Per Patient
                        </span>

                        <strong id="wtPatientDurationPreview">
                            —
                        </strong>

                    </div>

                </div>


                <!-- DESCRIPTION -->

                <div class="wt-field">

                    <label for="wtDescriptionSelect">
                        Description
                        <span>*</span>
                    </label>

                    <select id="wtDescriptionSelect">

                        <option value="">
                            Select Description
                        </option>

                    </select>

                </div>


                <!-- DAY OFF -->

                <div class="wt-day-off-box">

                    <label class="wt-switch-label">

                        <input
                            type="checkbox"
                            id="wtDayOff"
                        >

                        <span class="wt-switch"></span>

                        <span class="wt-switch-text">

                            <strong>
                                Day Off
                            </strong>

                            <small>
                                Mark selected day as off
                            </small>

                        </span>

                    </label>

                </div>


                <!-- ADD -->

                <div class="wt-add-slot-wrap">

                    <button
                        type="button"
                        class="wt-add-btn"
                        id="wtAddSlotButton"
                    >

                        <i class="fa-solid fa-plus"></i>

                        Add shift

                    </button>

                </div>

            </div>


            <div
                class="wt-alert"
                id="wtEntryMessage"
                hidden
            ></div>

        </div>


        <!-- ==================================================
             DAYS / SLOTS
        =================================================== -->

        <div class="wt-schedule-area">

            <div class="wt-schedule-heading">

                <div>

                    <h3>
                        Weekly Schedule
                    </h3>

                    <p>
                        Click on a day to view or manage its shifts.
                    </p>

                </div>

                <div
                    class="wt-total-badge"
                    id="wtTotalSlotsBadge"
                >
                    0 Shifts
                </div>

            </div>


            <!-- Empty State -->

            <div
                class="wt-empty-state"
                id="wtScheduleEmpty"
            >

                <div class="wt-empty-icon">

                    <i class="fa-regular fa-calendar-plus"></i>

                </div>

                <h4>
                    No schedule added yet
                </h4>

                <p>
                    Select a day, enter the shift timing and click
                    <strong>Add Shift</strong>.
                </p>

            </div>


            <!-- Accordion -->

            <div
                class="wt-days-list"
                id="wtDaysList"
            ></div>

        </div>


        <!-- ==================================================
             BUILDER FOOTER
        =================================================== -->

        <div class="wt-builder-footer">

            <button
                type="button"
                class="wt-cancel-btn"
                id="wtCancelBuilderButton"
            >

                Cancel

            </button>


            <button
                type="button"
                class="wt-save-btn"
                id="wtSaveScheduleButton"
            >

                <i class="fa-solid fa-floppy-disk"></i>

                Save Schedule

            </button>

        </div>

    </section>


    <!-- ======================================================
         SAVED SCHEDULES
    ======================================================= -->

    <section class="wt-card wt-saved-section">

        <div class="wt-card-heading">

            <div class="wt-heading-icon wt-green-icon">
                <i class="fa-solid fa-list-check"></i>
            </div>

            <div>

                <h2>
                    Saved Schedules
                </h2>

                <p>
                    View, edit or delete previously created OPD schedules.
                </p>

            </div>

        </div>


        <div
            class="wt-saved-container"
            id="wtSavedSchedulesContainer"
        ></div>

    </section>


    <!-- ======================================================
         VIEW MODAL
    ======================================================= -->

    <div
        class="wt-modal"
        id="wtViewModal"
        hidden
    >

        <div class="wt-modal-overlay"></div>

        <div class="wt-modal-box">

            <button
                type="button"
                class="wt-modal-close"
                id="wtViewModalClose"
            >
                <i class="fa-solid fa-xmark"></i>
            </button>

            <div class="wt-modal-header">

                <div class="wt-modal-icon">
                    <i class="fa-solid fa-calendar-check"></i>
                </div>

                <div>

                    <h3 id="wtModalHospital">
                        Schedule
                    </h3>

                    <p id="wtModalOpd">
                        OPD Timing
                    </p>

                </div>

            </div>

            <div
                class="wt-modal-content"
                id="wtModalContent"
            ></div>

        </div>

    </div>

</div>