/* =========================================================
   GKBOOKING - FUNCTION HALL PORTAL
========================================================= */


/* =========================================================
   ADMIN-ISSUED LOGIN DATA
=========================================================

   IMPORTANT:
   This is only for DEMO purposes.

   In the real website, Login ID and Password
   must be stored securely on a backend server/database.

========================================================= */

const DEMO_USER = {

    loginId: "GKFH001",

    password: "GK@12345",

    hallName: "GK Function Hall",

    hallId: "FH-0001",

    referralCode: "GKREF001"

};



/* =========================================================
   SAMPLE BOOKING DATA
========================================================= */

const bookings = [

    {
        id: "GKB1001",

        customer: "Rahul Kumar",

        mobile: "9876543210",

        event: "Marriage Function",

        date: "2026-08-18",

        time: "10:00 AM - 10:00 PM",

        guests: 500,

        amount: 85000,

        status: "pending",

        payment: "Advance Paid",

        address: "Mahabubnagar",

        notes: "Decoration required"
    },


    {
        id: "GKB1002",

        customer: "Priya Sharma",

        mobile: "9123456780",

        event: "Birthday Party",

        date: "2026-08-22",

        time: "6:00 PM - 10:00 PM",

        guests: 150,

        amount: 30000,

        status: "completed",

        payment: "Fully Paid",

        address: "Jadcherla",

        notes: "Birthday decoration"
    },


    {
        id: "GKB1003",

        customer: "Arjun Reddy",

        mobile: "9988776655",

        event: "Reception",

        date: "2026-08-28",

        time: "5:00 PM - 11:00 PM",

        guests: 350,

        amount: 65000,

        status: "pending",

        payment: "Advance Paid",

        address: "Nagarkurnool",

        notes: "Stage setup required"
    },


    {
        id: "GKB1004",

        customer: "Sanjay Kumar",

        mobile: "9000011111",

        event: "Engagement",

        date: "2026-09-05",

        time: "5:00 PM - 10:00 PM",

        guests: 250,

        amount: 45000,

        status: "pending",

        payment: "Advance Paid",

        address: "Wanaparthy",

        notes: "Food arrangement"
    },


    {
        id: "GKB1005",

        customer: "Anjali Reddy",

        mobile: "9111122222",

        event: "Saree Function",

        date: "2026-09-12",

        time: "9:00 AM - 5:00 PM",

        guests: 200,

        amount: 40000,

        status: "completed",

        payment: "Fully Paid",

        address: "Gadwal",

        notes: "No special requirements"
    }

];



/* =========================================================
   GLOBAL VARIABLES
========================================================= */

let currentCalendarDate = new Date();

let filteredBookings = [...bookings];



/* =========================================================
   DOM ELEMENTS
========================================================= */

const loginPage =
    document.getElementById("loginPage");

const dashboardPage =
    document.getElementById("dashboardPage");

const loginForm =
    document.getElementById("loginForm");

const loginMessage =
    document.getElementById("loginMessage");

const passwordInput =
    document.getElementById("password");

const togglePassword =
    document.getElementById("togglePassword");

const logoutBtn =
    document.getElementById("logoutBtn");

const menuItems =
    document.querySelectorAll(".menu-item");

const sections =
    document.querySelectorAll(".dashboard-section");



/* =========================================================
   CHECK EXISTING LOGIN
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const loggedIn =
        localStorage.getItem("gkbookingLoggedIn");

    if (loggedIn === "true") {

        showDashboard();

    } else {

        showLogin();

    }

    initializeDashboard();

});



/* =========================================================
   LOGIN
========================================================= */

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const loginId =
        document.getElementById("loginId")
        .value
        .trim();

    const password =
        passwordInput.value;


    if (
        loginId === DEMO_USER.loginId &&
        password === DEMO_USER.password
    ) {

        localStorage.setItem(
            "gkbookingLoggedIn",
            "true"
        );

        loginMessage.textContent =
            "Login successful.";

        loginMessage.style.color =
            "#16a34a";


        setTimeout(() => {

            showDashboard();

        }, 500);


    } else {

        loginMessage.textContent =
            "Invalid Login ID or Password.";

        loginMessage.style.color =
            "#dc2626";

    }

});



/* =========================================================
   PASSWORD SHOW / HIDE
========================================================= */

togglePassword.addEventListener("click", () => {

    const icon =
        togglePassword.querySelector("i");


    if (
        passwordInput.type === "password"
    ) {

        passwordInput.type = "text";

        icon.classList.remove(
            "fa-eye"
        );

        icon.classList.add(
            "fa-eye-slash"
        );

    } else {

        passwordInput.type = "password";

        icon.classList.remove(
            "fa-eye-slash"
        );

        icon.classList.add(
            "fa-eye"
        );

    }

});



/* =========================================================
   SHOW LOGIN
========================================================= */

function showLogin() {

    loginPage.classList.remove("hidden");

    dashboardPage.classList.add("hidden");

}



/* =========================================================
   SHOW DASHBOARD
========================================================= */

function showDashboard() {

    loginPage.classList.add("hidden");

    dashboardPage.classList.remove("hidden");

    loadHallInformation();

    renderCalendar();

    renderBookings();

    updateStatistics();

    renderUpcomingBookings();

}



/* =========================================================
   LOGOUT
========================================================= */

logoutBtn.addEventListener("click", () => {

    localStorage.removeItem(
        "gkbookingLoggedIn"
    );

    showLogin();

});



/* =========================================================
   LOAD FUNCTION HALL INFORMATION
========================================================= */

function loadHallInformation() {

    document.getElementById(
        "welcomeHallName"
    ).textContent =
        DEMO_USER.hallName;


    document.getElementById(
        "headerHallName"
    ).textContent =
        DEMO_USER.hallName;


    document.getElementById(
        "headerLoginId"
    ).textContent =
        DEMO_USER.loginId;


    document.getElementById(
        "hallIdDisplay"
    ).textContent =
        DEMO_USER.hallId;


    document.getElementById(
        "referralCodeDisplay"
    ).textContent =
        DEMO_USER.referralCode;

}



/* =========================================================
   DASHBOARD NAVIGATION
========================================================= */

menuItems.forEach(item => {

    item.addEventListener("click", () => {

        const target =
            item.dataset.section;


        switchSection(target);


        document.querySelector(
            ".sidebar"
        ).classList.remove(
            "mobile-open"
        );

    });

});



/* =========================================================
   SECTION SWITCH
========================================================= */

function switchSection(targetId) {

    sections.forEach(section => {

        section.classList.remove(
            "active-section"
        );

    });


    menuItems.forEach(item => {

        item.classList.remove(
            "active"
        );

    });


    const target =
        document.getElementById(targetId);

    if (target) {

        target.classList.add(
            "active-section"
        );

    }


    const selectedMenu =
        document.querySelector(
            `[data-section="${targetId}"]`
        );

    if (selectedMenu) {

        selectedMenu.classList.add(
            "active"
        );

    }

}



/* =========================================================
   VIEW ALL BUTTONS
========================================================= */

document.querySelectorAll(
    "[data-section]"
).forEach(button => {

    if (
        !button.classList.contains(
            "menu-item"
        )
    ) {

        button.addEventListener(
            "click",
            () => {

                switchSection(
                    button.dataset.section
                );

            }
        );

    }

});



/* =========================================================
   CALENDAR
========================================================= */

function renderCalendar() {

    const calendar =
        document.getElementById(
            "calendar"
        );


    const monthTitle =
        document.getElementById(
            "calendarMonth"
        );


    calendar.innerHTML = "";


    const year =
        currentCalendarDate.getFullYear();

    const month =
        currentCalendarDate.getMonth();


    const monthName =
        currentCalendarDate.toLocaleString(
            "default",
            {
                month: "long"
            }
        );


    monthTitle.textContent =
        `${monthName} ${year}`;


    const days =
        [
            "Sun",
            "Mon",
            "Tue",
            "Wed",
            "Thu",
            "Fri",
            "Sat"
        ];


    days.forEach(day => {

        const element =
            document.createElement(
                "div"
            );

        element.className =
            "calendar-day-name";

        element.textContent =
            day;

        calendar.appendChild(
            element
        );

    });


    const firstDay =
        new Date(
            year,
            month,
            1
        ).getDay();


    const totalDays =
        new Date(
            year,
            month + 1,
            0
        ).getDate();


    for (
        let i = 0;
        i < firstDay;
        i++
    ) {

        const empty =
            document.createElement(
                "div"
            );

        empty.className =
            "calendar-day empty";

        calendar.appendChild(
            empty
        );

    }


    for (
        let day = 1;
        day <= totalDays;
        day++
    ) {

        const element =
            document.createElement(
                "div"
            );

        element.className =
            "calendar-day";


        element.textContent =
            day;


        const dateString =
            `${year}-${String(
                month + 1
            ).padStart(2, "0")}-${String(
                day
            ).padStart(2, "0")}`;


        const booking =
            bookings.find(
                item =>
                    item.date ===
                    dateString
            );


        if (booking) {

            if (
                booking.status ===
                "completed"
            ) {

                element.classList.add(
                    "completed"
                );

            } else {

                element.classList.add(
                    "booked"
                );

            }


            const dot =
                document.createElement(
                    "span"
                );

            dot.className =
                "booking-dot";

            element.appendChild(
                dot
            );


            element.title =
                `${booking.customer} - ${booking.event}`;

            element.addEventListener(
                "click",
                () => {

                    openBookingModal(
                        booking
                    );

                }
            );

        }


        const today =
            new Date();


        if (
            day === today.getDate() &&
            month === today.getMonth() &&
            year === today.getFullYear()
        ) {

            element.classList.add(
                "today"
            );

        }


        calendar.appendChild(
            element
        );

    }

}



/* =========================================================
   CALENDAR NAVIGATION
========================================================= */

document.getElementById(
    "previousMonth"
).addEventListener(
    "click",
    () => {

        currentCalendarDate.setMonth(
            currentCalendarDate.getMonth() - 1
        );

        renderCalendar();

    }
);


document.getElementById(
    "nextMonth"
).addEventListener(
    "click",
    () => {

        currentCalendarDate.setMonth(
            currentCalendarDate.getMonth() + 1
        );

        renderCalendar();

    }
);



/* =========================================================
   RENDER BOOKINGS
========================================================= */

function renderBookings() {

    const tbody =
        document.getElementById(
            "bookingTableBody"
        );


    tbody.innerHTML = "";


    filteredBookings.forEach(
        booking => {

            const row =
                document.createElement(
                    "tr"
                );


            row.innerHTML = `

                <td>
                    <strong>
                        ${booking.id}
                    </strong>
                </td>

                <td>
                    <div class="customer-name">
                        ${booking.customer}
                    </div>
                </td>

                <td>
                    <span class="customer-mobile">
                        ${booking.mobile}
                    </span>
                </td>

                <td>
                    ${booking.event}
                </td>

                <td>
                    ${formatDate(booking.date)}
                </td>

                <td>
                    <span class="amount">
                        ₹${booking.amount.toLocaleString("en-IN")}
                    </span>
                </td>

                <td>
                    <span class="status ${booking.status}">
                        ${capitalize(
                            booking.status
                        )}
                    </span>
                </td>

                <td>

                    <button
                        class="view-btn"
                        onclick="openBookingModalById('${booking.id}')"
                    >
                        View
                    </button>

                </td>

            `;


            tbody.appendChild(row);

        }
    );

}



/* =========================================================
   UPDATE STATISTICS
========================================================= */

function updateStatistics() {

    const total =
        bookings.length;


    const pending =
        bookings.filter(
            b => b.status === "pending"
        ).length;


    const completed =
        bookings.filter(
            b => b.status === "completed"
        ).length;


    const cancelled =
        bookings.filter(
            b => b.status === "cancelled"
        ).length;


    document.getElementById(
        "totalBookingsDisplay"
    ).textContent =
        total;


    document.getElementById(
        "pendingBookingsDisplay"
    ).textContent =
        pending;


    document.getElementById(
        "bookingTotal"
    ).textContent =
        total;


    document.getElementById(
        "bookingPending"
    ).textContent =
        pending;


    document.getElementById(
        "bookingCompleted"
    ).textContent =
        completed;


    document.getElementById(
        "bookingCancelled"
    ).textContent =
        cancelled;


    document.getElementById(
        "notificationCount"
    ).textContent =
        pending;

}



/* =========================================================
   UPCOMING BOOKINGS
========================================================= */

function renderUpcomingBookings() {

    const container =
        document.getElementById(
            "upcomingBookings"
        );


    container.innerHTML = "";


    const upcoming =
        [...bookings]
            .sort(
                (a, b) =>
                    new Date(a.date) -
                    new Date(b.date)
            )
            .slice(0, 4);


    if (upcoming.length === 0) {

        container.innerHTML =
            `<p>No upcoming bookings.</p>`;

        return;

    }


    upcoming.forEach(
        booking => {

            const date =
                new Date(
                    booking.date
                );


            const element =
                document.createElement(
                    "div"
                );

            element.className =
                "upcoming-booking";


            element.innerHTML = `

                <div class="upcoming-left">

                    <div class="date-box">

                        <strong>
                            ${date.getDate()}
                        </strong>

                        <small>
                            ${date.toLocaleString(
                                "default",
                                {
                                    month: "short"
                                }
                            )}
                        </small>

                    </div>


                    <div class="upcoming-info">

                        <h4>
                            ${booking.customer}
                        </h4>

                        <p>
                            ${booking.event}
                        </p>

                    </div>

                </div>


                <span class="status ${booking.status}">
                    ${capitalize(
                        booking.status
                    )}
                </span>

            `;


            container.appendChild(
                element
            );

        }
    );

}



/* =========================================================
   SEARCH BOOKINGS
========================================================= */

document.getElementById(
    "bookingSearch"
).addEventListener(
    "input",
    function() {

        const search =
            this.value
                .toLowerCase()
                .trim();


        filteredBookings =
            bookings.filter(
                booking =>

                    booking.id
                        .toLowerCase()
                        .includes(search)

                    ||

                    booking.customer
                        .toLowerCase()
                        .includes(search)

                    ||

                    booking.mobile
                        .includes(search)

                    ||

                    booking.event
                        .toLowerCase()
                        .includes(search)

            );


        renderBookings();

    }
);



/* =========================================================
   STATUS FILTER
========================================================= */

document.getElementById(
    "statusFilter"
).addEventListener(
    "change",
    function() {

        const status =
            this.value;


        if (status === "all") {

            filteredBookings =
                [...bookings];

        } else {

            filteredBookings =
                bookings.filter(
                    booking =>
                        booking.status ===
                        status
                );

        }


        renderBookings();

    }
);



/* =========================================================
   BOOKING MODAL
========================================================= */

function openBookingModalById(id) {

    const booking =
        bookings.find(
            item => item.id === id
        );


    if (booking) {

        openBookingModal(
            booking
        );

    }

}



function openBookingModal(booking) {

    const modal =
        document.getElementById(
            "bookingModal"
        );


    const details =
        document.getElementById(
            "bookingDetails"
        );


    details.innerHTML = `

        <div class="detail-item">

            <span>Booking ID</span>

            <strong>
                ${booking.id}
            </strong>

        </div>


        <div class="detail-item">

            <span>Status</span>

            <strong>
                ${capitalize(
                    booking.status
                )}
            </strong>

        </div>


        <div class="detail-item">

            <span>Customer Name</span>

            <strong>
                ${booking.customer}
            </strong>

        </div>


        <div class="detail-item">

            <span>Mobile Number</span>

            <strong>
                ${booking.mobile}
            </strong>

        </div>


        <div class="detail-item">

            <span>Event Type</span>

            <strong>
                ${booking.event}
            </strong>

        </div>


        <div class="detail-item">

            <span>Booking Date</span>

            <strong>
                ${formatDate(
                    booking.date
                )}
            </strong>

        </div>


        <div class="detail-item">

            <span>Time</span>

            <strong>
                ${booking.time}
            </strong>

        </div>


        <div class="detail-item">

            <span>Guests</span>

            <strong>
                ${booking.guests}
            </strong>

        </div>


        <div class="detail-item">

            <span>Booking Amount</span>

            <strong>
                ₹${booking.amount.toLocaleString("en-IN")}
            </strong>

        </div>


        <div class="detail-item">

            <span>Payment</span>

            <strong>
                ${booking.payment}
            </strong>

        </div>


        <div class="detail-item full">

            <span>Address</span>

            <strong>
                ${booking.address}
            </strong>

        </div>


        <div class="detail-item full">

            <span>Notes</span>

            <strong>
                ${booking.notes}
            </strong>

        </div>

    `;


    modal.classList.remove(
        "hidden"
    );

}



/* =========================================================
   CLOSE MODAL
========================================================= */

document.getElementById(
    "modalClose"
).addEventListener(
    "click",
    closeModal
);


document.getElementById(
    "bookingModal"
).addEventListener(
    "click",
    function(event) {

        if (
            event.target === this
        ) {

            closeModal();

        }

    }
);


function closeModal() {

    document.getElementById(
        "bookingModal"
    ).classList.add(
        "hidden"
    );

}



/* =========================================================
   MOBILE MENU
========================================================= */

document.getElementById(
    "mobileMenuBtn"
).addEventListener(
    "click",
    () => {

        document.querySelector(
            ".sidebar"
        ).classList.toggle(
            "mobile-open"
        );

    }
);



/* =========================================================
   FORMAT DATE
========================================================= */

function formatDate(dateString) {

    const date =
        new Date(
            dateString + "T00:00:00"
        );


    return date.toLocaleDateString(
        "en-IN",
        {
            day: "2-digit",
            month: "short",
            year: "numeric"
        }
    );

}



/* =========================================================
   CAPITALIZE
========================================================= */

function capitalize(text) {

    return text
        .charAt(0)
        .toUpperCase()
        +
        text.slice(1);

}



/* =========================================================
   INITIALIZE
========================================================= */

function initializeDashboard() {

    renderCalendar();

    renderBookings();

    updateStatistics();

    renderUpcomingBookings();

}