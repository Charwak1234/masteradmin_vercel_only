<?php
/*
==========================================================
        HOSPITAL MANAGEMENT ADMIN
        DOCTOR DASHBOARD
==========================================================

Frontend development version.

BACKEND INTEGRATION:
- Doctor authentication should be handled by backend.
- Doctor session should be validated here.
- Doctor's hospital list should come from backend.
- Appointment data should come from backend.

DEFAULT SECTION:
Appointments
==========================================================
*/
?>

<!DOCTYPE html>
<html lang="en">

<head>

    <meta charset="UTF-8">

    <meta
        name="viewport"
        content="width=device-width, initial-scale=1.0"
    >

    <title>Hospital Management | Doctor Dashboard</title>


    <!-- ==================================================
                        FONT AWESOME
    =================================================== -->

    <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"
    >
    <link
    rel="stylesheet"
    href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css"
>


    <!-- ==================================================
                        MAIN CSS
    =================================================== -->

    <link
        rel="stylesheet"
        href="css/hospital-management.css"
    >
    <link rel="stylesheet"
      href="css/weekly-timings.css">

    <link rel="stylesheet"
      href="css/leave-records.css">

    <link rel="stylesheet"
      href="css/special-occurrence.css">

    <link
    rel="stylesheet"
    href="css/allotted-to.css">

    <link
    rel="stylesheet"
    href="css/opd-fees.css">

    <link
    rel="stylesheet"
    href="css/mr-schedule.css">

    <link rel="stylesheet"
      href="css/appointments.css">
    

</head>


<body>


<!-- ==========================================================
                        DASHBOARD
=========================================================== -->

<div class="hm-dashboard">


    <!-- ======================================================
                            SIDEBAR
    ======================================================= -->

    <aside class="hm-sidebar">


        <!-- ==================================================
                            SIDEBAR HEADER
        =================================================== -->

        <div class="hm-sidebar-header">

            <div class="hm-logo">

                <div class="hm-logo-icon">

                    <i class="fa-solid fa-heart-pulse"></i>

                </div>

                <div>

                    <h2>HospitalCare</h2>

                    <span>Doctor Portal</span>

                </div>

            </div>

        </div>


        <!-- ==================================================
                            DOCTOR PROFILE
        =================================================== -->
        <button type="button"
                class="hm-doctor-mini-profile"
                id="sidebarDoctorProfileButton">

            <div class="hm-doctor-avatar">
                <i class="fa-solid fa-user-doctor"></i>
            </div>

            <div class="hm-doctor-info">
                <strong id="sidebarDoctorName">Dr. Doctor</strong>
                <span>Medical Professional</span>
            </div>

        </button>


        <!-- ==================================================
                            NAVIGATION
        =================================================== -->

        <nav class="hm-navigation">


            <div class="hm-nav-label">
                MAIN MENU
            </div>


            <!-- APPOINTMENTS -->

            <button
                type="button"
                class="hm-nav-item active"
                data-section="appointments"
            >

                <span class="hm-nav-icon">

                    <i class="fa-regular fa-calendar-check"></i>

                </span>

                <span class="hm-nav-text">
                    Appointments
                </span>

            </button>


            <!-- ==================================================
                            SCHEDULE PARENT
            =================================================== -->

            <button
                type="button"
                class="hm-nav-item hm-schedule-parent"
                id="scheduleMenuButton"
            >

                <span class="hm-nav-icon">

                    <i class="fa-regular fa-calendar-days"></i>

                </span>

                <span class="hm-nav-text">
                    Schedule
                </span>

                <i
                    class="fa-solid fa-chevron-down hm-nav-arrow"
                    id="scheduleArrow"
                ></i>

            </button>


            <!-- ==================================================
                            SCHEDULE SUBMENU
            =================================================== -->

            <div
                class="hm-submenu"
                id="scheduleSubmenu"
            >

                <button
                    type="button"
                    class="hm-submenu-item"
                    data-section="weekly-timings"
                >

                    <span class="hm-submenu-dot"></span>

                    Weekly Timings

                </button>


                <button
                    type="button"
                    class="hm-submenu-item"
                    data-section="leave-records"
                >

                    <span class="hm-submenu-dot"></span>

                    Leave Records

                </button>


                <button
                    type="button"
                    class="hm-submenu-item"
                    data-section="special-occurrence"
                >

                    <span class="hm-submenu-dot"></span>

                    Special Occurrence

                </button>

                                <button
                    type="button"
                    class="hm-submenu-item"
                    data-section="allotted-to"
                >

                    <span class="hm-submenu-dot"></span>

                    Allotted To

                </button>


                <button
                    type="button"
                    class="hm-submenu-item"
                    data-section="opd-fees"
                >

                    <span class="hm-submenu-dot"></span>

                    OPD Fees

                </button>


                <button
                    type="button"
                    class="hm-submenu-item"
                    data-section="mr-schedule"
                >

                    <span class="hm-submenu-dot"></span>

                    MR Schedule

                </button>

            </div>


            <div class="hm-nav-divider"></div>


            <div class="hm-nav-label">
                ACCOUNT
            </div>


            <!-- LOGOUT -->

            <button
                type="button"
                class="hm-nav-item hm-logout-button"
                id="logoutButton"
            >

                <span class="hm-nav-icon">

                    <i class="fa-solid fa-arrow-right-from-bracket"></i>

                </span>

                <span class="hm-nav-text">
                    Logout
                </span>

            </button>


        </nav>


        <!-- ==================================================
                            SIDEBAR FOOTER
        =================================================== -->

        <div class="hm-sidebar-footer">

            <div class="hm-secure-status">

                <span class="hm-secure-dot"></span>

                <span>
                    Secure Session
                </span>

            </div>

            <small>
                Hospital Management Portal
            </small>

        </div>


    </aside>


    <!-- ======================================================
                        MAIN CONTENT
    ======================================================= -->

    <main class="hm-main">


        <!-- ==================================================
                            TOP BAR
        =================================================== -->

        <header class="hm-topbar">


            <div class="hm-page-heading">

                <div>

                    <span
                        class="hm-page-kicker"
                        id="pageKicker"
                    >
                        DOCTOR DASHBOARD
                    </span>

                    <h1 id="pageTitle">
                        Appointments
                    </h1>

                    <p id="pageDescription">
                        View and manage appointments received from patients.
                    </p>

                </div>

            </div>


            <!-- TOP RIGHT -->

            <div class="hm-topbar-right">


                <div class="hm-current-date">

                    <i class="fa-regular fa-calendar"></i>

                    <span id="currentDate">
                        --
                    </span>

                </div>


                <div class="hm-notification">

                    <button
                        type="button"
                        class="hm-icon-button"
                        title="Notifications"
                    >

                        <i class="fa-regular fa-bell"></i>

                        <span class="hm-notification-dot"></span>

                    </button>

                </div>


                <button
                    type="button"
                    class="hm-top-avatar hm-top-avatar-button"
                    id="doctorProfileButton"
                    title="My Profile"
                    aria-label="Open My Profile"
                >

                    <i class="fa-solid fa-user-doctor"></i>

                </button>

            </div>

        </header>


        <!-- ==================================================
                            CONTENT
        =================================================== -->

        <section
            class="hm-content"
            id="hmContent"
        >

            <!--
                Sections are loaded here through dashboard.js.
            -->

        </section>


    </main>


</div>


<!-- ==========================================================
                        JAVASCRIPT
=========================================================== -->

<script src="js/appointments.js"></script>

<script src="js/dashboard.js"></script>

<script src="js/doctor-profile.js"></script>

<script src="js/weekly-timings.js"></script>

<script src="js/leave-records.js"></script>

<script src="js/special-occurrence.js"></script>

<script src="js/allotted-to.js"></script>

<script src="js/opd-fees.js"></script>

<script src="js/mr-schedule.js"></script>




</body>

</html>