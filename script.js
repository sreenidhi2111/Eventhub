
// EVENTHUB STUDENT REGISTRATION VALIDATION

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Get password values
        const password = document.getElementById("newPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;
        // Get and validate email
        const email = document.getElementById("studentEmail").value.trim();

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

        // Check password length
        if (password.length < 8) {
            alert("Password must contain at least 8 characters.");
            return;
        }

        // Check whether passwords match
        if (password !== confirmPassword) {
            alert("Passwords do not match. Please try again.");
            return;
        }

        // Registration success message
        alert("Registration successful! Welcome to EventHub.");

        registerForm.reset();

    });

}
// EVENTHUB LOGIN FORM VALIDATION

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        if (email === "" || password === "") {
            alert("Please enter your email and password.");
            return;
        }

        alert("Login form submitted successfully!");

        loginForm.reset();

    });

}

// EVENTHUB EVENT SEARCH AND CATEGORY FILTER

const eventSearch = document.getElementById("eventSearch");
const categoryFilter = document.getElementById("categoryFilter");
const eventItems = document.querySelectorAll(".event-item");
const noEvents = document.getElementById("noEvents");


// EVENTHUB - READ CATEGORY FROM HOMEPAGE

const urlParams = new URLSearchParams(window.location.search);
const homepageCategory = (urlParams.get("category") || "").toLowerCase();

if (categoryFilter && homepageCategory) {
    categoryFilter.value = homepageCategory;
    filterEvents();
}


function filterEvents() {

    if (!eventSearch || !categoryFilter) {
        return;
    }

    const searchText = eventSearch.value.toLowerCase().trim();
    const selectedCategory = categoryFilter.value;

    let visibleCount = 0;

    eventItems.forEach(function(event) {

        const eventName = event.querySelector("h2").textContent.toLowerCase();
        const eventCategory = event.dataset.category;

        const matchesSearch = eventName.includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            selectedCategory === eventCategory;

        if (matchesSearch && matchesCategory) {
            event.style.display = "block";
            visibleCount++;
        } else {
            event.style.display = "none";
        }

    });

    if (noEvents) {
        noEvents.style.display = visibleCount === 0 ? "block" : "none";
    }
}

if (eventSearch && categoryFilter) {
    eventSearch.addEventListener("input", filterEvents);
    categoryFilter.addEventListener("change", filterEvents);
}

// EVENTHUB EVENT REGISTRATION

const registerEventBtn = document.getElementById("registerEventBtn");
const registrationMessage = document.getElementById("registrationMessage");

if (registerEventBtn && registrationMessage) {

    const eventId = "code-carnival";
    const registrationKey = "eventhub_registration_" + eventId;

    // Check whether the student has already registered
    if (localStorage.getItem(registrationKey) === "registered") {
        registerEventBtn.textContent = "Already Registered";
        registerEventBtn.disabled = true;
        registrationMessage.textContent =
            "You have already registered for this event! 💜";
    }

    registerEventBtn.addEventListener("click", function () {

        if (localStorage.getItem(registrationKey) === "registered") {
            registrationMessage.textContent =
                "You are already registered for this event.";
            return;
        }

        localStorage.setItem(registrationKey, "registered");

        registerEventBtn.textContent = "Already Registered";
        registerEventBtn.disabled = true;

        registrationMessage.textContent =
            "Registration successful! See you at the event. 🎉";

    });
}

// EVENTHUB - DISPLAY MY REGISTRATIONS

const registrationsList = document.getElementById("registrationsList");
const totalRegistrations = document.getElementById("totalRegistrations");

if (registrationsList && totalRegistrations) {

    const registeredEvents = [];

    // Check Code Carnival registration
    if (localStorage.getItem("eventhub_registration_code-carnival") === "registered") {
        registeredEvents.push({
            name: "Code Carnival",
            category: "Technical",
            date: "To be announced",
            venue: "College Campus"
        });
    }

    // Update total registration count
    totalRegistrations.textContent = registeredEvents.length;

    // Display registered events
    if (registeredEvents.length > 0) {

        registrationsList.innerHTML = "";

        registeredEvents.forEach(function(event) {

            const eventCard = document.createElement("div");
            eventCard.className = "registration-event-card";

            eventCard.innerHTML = `
                <h3>${event.name}</h3>
                <p><strong>Category:</strong> ${event.category}</p>
                <p><strong>Date:</strong> ${event.date}</p>
                <p><strong>Venue:</strong> ${event.venue}</p>
                <span class="registration-status">Registered</span>
            `;

            registrationsList.appendChild(eventCard);

        });

    }

}

// EVENTHUB - ATTENDANCE MANAGEMENT

const attendanceEvent = document.getElementById("attendanceEvent");
const attendanceStudentList = document.getElementById("attendanceStudentList");
const saveAttendanceBtn = document.getElementById("saveAttendanceBtn");
const attendanceMessage = document.getElementById("attendanceMessage");

if (attendanceEvent && attendanceStudentList && saveAttendanceBtn) {

    function displayStudents() {

        const selectedEvent = attendanceEvent.value;

        attendanceMessage.textContent = "";

        if (selectedEvent === "") {
            attendanceStudentList.innerHTML =
                '<p class="attendance-empty">Select an event to view registered students.</p>';
            return;
        }

        const isRegistered =
            localStorage.getItem("eventhub_registration_" + selectedEvent);

        if (isRegistered !== "registered") {
            attendanceStudentList.innerHTML =
                '<p class="attendance-empty">No students have registered for this event yet.</p>';
            return;
        }

        const savedStatus = localStorage.getItem(
            "eventhub_attendance_" + selectedEvent
        ) || "Absent";

        attendanceStudentList.innerHTML = `
            <div class="attendance-student">
                <p>Demo Student</p>
                <select id="studentAttendance">
                    <option value="Present" ${savedStatus === "Present" ? "selected" : ""}>Present</option>
                    <option value="Absent" ${savedStatus === "Absent" ? "selected" : ""}>Absent</option>
                </select>
            </div>
        `;
    }

    attendanceEvent.addEventListener("change", displayStudents);

    saveAttendanceBtn.addEventListener("click", function() {

        const selectedEvent = attendanceEvent.value;

        if (selectedEvent === "") {
            attendanceMessage.textContent = "Please select an event first.";
            return;
        }

        const studentAttendance = document.getElementById("studentAttendance");

        if (!studentAttendance) {
            attendanceMessage.textContent = "No registered students to update.";
            return;
        }

        localStorage.setItem(
            "eventhub_attendance_" + selectedEvent,
            studentAttendance.value
        );

        attendanceMessage.textContent =
            "Attendance saved successfully! 💜";
    });

    displayStudents();
}

// EVENTHUB - AUTOMATIC CERTIFICATE GENERATION

const certificatesList = document.getElementById("certificatesList");
const totalCertificates = document.getElementById("totalCertificates");

if (certificatesList && totalCertificates) {

    const attendanceStatus = localStorage.getItem(
        "eventhub_attendance_code-carnival"
    );

    if (attendanceStatus === "Present") {

        totalCertificates.textContent = "1";

        certificatesList.innerHTML = `
            <div class="certificate-card">
                <h3>Code Carnival</h3>
                <p>Congratulations! You successfully attended this event.</p>
                <span class="registration-status">
                    Eligible for Certificate
                </span>
                <br><br>
                <button id="downloadCertificateBtn" class="primary-btn">
                    Download Certificate
                </button>
            </div>
        `;

        document.getElementById("downloadCertificateBtn")
            .addEventListener("click", function () {

                const certificateWindow = window.open("", "_blank");

                if (!certificateWindow) {
                    alert("Please allow pop-ups.");
                    return;
                }

                certificateWindow.document.write(`
                    <html>
                    <head>
                        <title>EventHub Certificate</title>
                        <style>
                            body {
                                font-family: Georgia, serif;
                                text-align: center;
                                padding: 60px;
                                background: #f8f5ff;
                            }
                            .certificate {
                                background: white;
                                border: 8px double #8061bc;
                                padding: 50px;
                            }
                            h1, h2 { color: #604394; }
                            p { font-size: 19px; }
                        </style>
                    </head>
                    <body>
                        <div class="certificate">
                            <h1>EVENTHUB</h1>
                            <h2>Certificate of Participation</h2>
                            <p>This certificate is proudly presented to</p>
                            <h2>Demo Student</h2>
                            <p>For successfully participating in</p>
                            <h2>Code Carnival</h2>
                            <p>Congratulations on your achievement!</p>
                        </div>
                        <br>
                        <button onclick="window.print()">
                            Print / Save as PDF
                        </button>
                    </body>
                    </html>
                `);

                certificateWindow.document.close();
            });

    } else {

        totalCertificates.textContent = "0";

        certificatesList.innerHTML = `
            <p class="certificate-empty">
                No certificates available yet.
                Attend an event and get your certificate here!
            </p>
        `;
    }
}
// EVENTHUB - VIEW EVENT DETAILS

function viewEvent(eventId) {
    window.location.href = "event-details.html?event=" + eventId;
}

