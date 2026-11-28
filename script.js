javascript
// ========================================
// 1. SEARCH SERVICES
// ========================================

function findServices() {
    const serviceInput = document.getElementById("serviceInput");
    const locationInput = document.getElementById("locationInput");
    const message = document.getElementById("searchMessage");

    if (!serviceInput || !locationInput || !message) return;

    const service = serviceInput.value.trim().toLowerCase();
    const location = locationInput.value.trim();
    const cards = document.querySelectorAll(".service-card");

    if (!service) {
        message.textContent = "Please enter a service name.";
        return;
    }

    let found = false;

    cards.forEach(function(card) {
        const heading = card.querySelector("h3");
        const name = heading ? heading.textContent.toLowerCase() : "";

        const matches = name.includes(service);

        card.style.display = matches ? "" : "none";

        if (matches) found = true;
    });

    if (found) {
        message.textContent = location
            ? "Showing " + service + " services near " + location + "."
            : "Services found for " + service + ".";

        document.getElementById("services")
            ?.scrollIntoView({ behavior: "smooth" });
    } else {
        message.textContent = "Sorry, no matching service found.";

        cards.forEach(function(card) {
            card.style.display = "";
        });
    }
}


// ========================================
// 2. LOGIN AND SIGNUP
// ========================================

let isSignup = false;

function openAuth(event) {
    if (event) event.preventDefault();

    const overlay = document.getElementById("authOverlay");
    const message = document.getElementById("authMessage");

    if (overlay) overlay.style.display = "flex";
    if (message) message.textContent = "";
}

function closeAuth() {
    const overlay = document.getElementById("authOverlay");

    if (overlay) overlay.style.display = "none";
}

function switchAuth(event) {
    if (event) event.preventDefault();

    isSignup = !isSignup;

    const title = document.getElementById("authTitle");
    const subtitle = document.getElementById("authSubtitle");
    const name = document.getElementById("authName");
    const submit = document.getElementById("authSubmit");
    const switchLink = document.getElementById("authSwitch");
    const message = document.getElementById("authMessage");

    if (title) {
        title.textContent = isSignup ? "Create Account" : "Welcome Back!";
    }

    if (subtitle) {
        subtitle.textContent = isSignup
            ? "Sign up for your WorkNest account"
            : "Login to your WorkNest account";
    }

    if (name) {
        name.hidden = !isSignup;
        name.required = isSignup;
    }

    if (submit) {
        submit.textContent = isSignup ? "Sign Up" : "Login";
    }

    if (switchLink) {
        switchLink.replaceChildren();

        switchLink.append(
            document.createTextNode(
                isSignup
                    ? "Already have an account? "
                    : "Don't have an account? "
            )
        );

        const link = document.createElement("a");
        link.href = "#";
        link.textContent = isSignup ? "Login" : "Sign Up";
        link.addEventListener("click", switchAuth);

        switchLink.appendChild(link);
    }

    if (message) message.textContent = "";
}


// ========================================
// 3. SERVICE DETAILS
// ========================================

const servicesData = {
    "Electrician": {
        icon: "⚡",
        description: "Electrical repairs, wiring and installation services.",
        price: "₹200 onwards"
    },

    "Plumber": {
        icon: "🔧",
        description: "Tap repairs, pipe installation and plumbing maintenance.",
        price: "₹150 onwards"
    },

    "Computer Repair": {
        icon: "💻",
        description: "Computer troubleshooting, software and laptop repair.",
        price: "₹300 onwards"
    },

    "Home Tutor": {
        icon: "📚",
        description: "Personal tutoring and academic learning support.",
        price: "₹250 per session onwards"
    }
};

function viewDetails(service) {
    const selected = servicesData[service];

    if (!selected) return;

    const icon = document.getElementById("detailIcon");
    const title = document.getElementById("detailTitle");
    const description = document.getElementById("detailDescription");
    const price = document.getElementById("detailPrice");
    const location = document.getElementById("detailLocation");
    const message = document.getElementById("bookingMessage");
    const overlay = document.getElementById("serviceOverlay");

    if (icon) icon.textContent = selected.icon;
    if (title) title.textContent = service;
    if (description) description.textContent = selected.description;
    if (price) price.textContent = selected.price;
    if (location) location.textContent = "Your local area";
    if (message) message.textContent = "";
    if (overlay) overlay.style.display = "flex";
}

function closeDetails() {
    const overlay = document.getElementById("serviceOverlay");

    if (overlay) overlay.style.display = "none";
}


// ========================================
// 4. OPEN BOOKING FORM
// ========================================

function bookService() {
    const form = document.getElementById("bookingForm");
    const dateInput = document.getElementById("bookingDate");
    const serviceTitle = document.getElementById("detailTitle");
    const serviceInput = document.getElementById("bookingService");
    const result = document.getElementById("bookingResult");

    if (!form || !dateInput || !serviceTitle || !serviceInput) {
        alert("Booking form elements are missing from index.html.");
        return;
    }

    form.reset();

    serviceInput.value = serviceTitle.textContent;

    if (result) result.textContent = "";

    const today = new Date();

    const localToday = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    dateInput.min = localToday;
    dateInput.value = localToday;

    closeDetails();

    const bookingOverlay = document.getElementById("bookingOverlay");

    if (bookingOverlay) bookingOverlay.style.display = "flex";
}

function closeBooking() {
    const overlay = document.getElementById("bookingOverlay");

    if (overlay) overlay.style.display = "none";
}


// ========================================
// 5. MY BOOKINGS - LOCAL STORAGE
// ========================================

function getSavedBookings() {
    try {
        const bookings = JSON.parse(
            localStorage.getItem("workNestBookings") || "[]"
        );

        return Array.isArray(bookings) ? bookings : [];
    } catch (error) {
        return [];
    }
}

function showBookings() {
    const container = document.getElementById("myBookingsList");

    if (!container) return;

    container.replaceChildren();

    const bookings = getSavedBookings();

    if (bookings.length === 0) {
        const message = document.createElement("p");
        message.className = "no-bookings";
        message.textContent =
            "No bookings yet. Book a service to get started!";

        container.appendChild(message);
        return;
    }

    bookings.slice().reverse().forEach(function(booking) {
        const card = document.createElement("div");
        card.className = "booking-card";

        const title = document.createElement("h3");
        title.textContent = booking.service || "Service";

        const name = document.createElement("p");
        name.textContent = "Customer: " + (booking.name || "");

        const phone = document.createElement("p");
        phone.textContent = "Phone: " + (booking.phone || "");

        const address = document.createElement("p");
        address.textContent = "Address: " + (booking.address || "");

        const date = document.createElement("p");
        date.textContent = "Date: " + (booking.date || "");

        const status = document.createElement("span");
        status.className = "booking-status";
        status.textContent = booking.status || "Demo Request";

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-booking";
        deleteButton.textContent = "Delete Booking";

        deleteButton.addEventListener("click", function() {
            deleteBooking(booking.id);
        });

        card.append(
            title,
            name,
            phone,
            address,
            date,
            status,
            deleteButton
        );

        container.appendChild(card);
    });
}

function deleteBooking(id) {
    const bookings = getSavedBookings().filter(function(booking) {
        return booking.id !== id;
    });

    localStorage.setItem("workNestBookings", JSON.stringify(bookings));

    showBookings();
}


// ========================================
// 6. RATINGS AND REVIEWS
// ========================================

let selectedRating = 0;

function getSavedReviews() {
    try {
        const reviews = JSON.parse(
            localStorage.getItem("workNestReviews") || "[]"
        );

        return Array.isArray(reviews) ? reviews : [];
    } catch (error) {
        return [];
    }
}

function updateStars(rating) {
    selectedRating = rating;

    document.querySelectorAll("#starRating .star").forEach(function(star) {
        const value = Number(star.dataset.rating);

        star.classList.toggle("active", value <= rating);

        star.setAttribute(
            "aria-pressed",
            value === rating ? "true" : "false"
        );
    });
}

function showReviews() {
    const container = document.getElementById("reviewsList");

    if (!container) return;

    container.replaceChildren();

    const reviews = getSavedReviews();

    if (reviews.length === 0) {
        const message = document.createElement("p");
        message.className = "no-reviews";
        message.textContent =
            "No reviews yet. Be the first to review!";

        container.appendChild(message);
        return;
    }

    reviews.slice().reverse().forEach(function(review) {
        const card = document.createElement("article");
        card.className = "review-card";

        const name = document.createElement("h4");
        name.textContent = review.name || "Anonymous";

        const service = document.createElement("p");
        service.textContent = "Service: " + (review.service || "");

        const stars = document.createElement("div");
        stars.className = "review-stars";

        const rating = Math.max(
            0,
            Math.min(5, Number(review.rating) || 0)
        );

        stars.textContent =
            "★".repeat(rating) + "☆".repeat(5 - rating);

        const text = document.createElement("p");
        text.textContent = review.text || "";

        const date = document.createElement("p");
        date.className = "review-date";
        date.textContent = review.date || "";

        card.append(name, service, stars, text, date);

        container.appendChild(card);
    });
}


// ========================================
// 7. CONTACT PROVIDER
// ========================================

function contactProvider(providerName, serviceName) {
    const message = document.getElementById("providerMessage");

    if (message) {
        message.textContent =
            providerName + " provides " + serviceName +
            " services. Select the service below to start a demo booking.";
    }

    const serviceInput = document.getElementById("serviceInput");

    if (serviceInput) {
        serviceInput.value = serviceName;
    }

    const section = document.getElementById("services");

    if (section) {
        section.scrollIntoView({ behavior: "smooth" });
    }
}


// ========================================
// 8. LOAD PROVIDERS FROM MYSQL BACKEND
// ========================================

async function loadProvidersFromDatabase() {
    const providersList = document.getElementById("providersList");

    if (!providersList) return;

    try {
        const response = await fetch(
            "http://localhost:3000/api/providers"
        );

        if (!response.ok) {
            throw new Error("Failed to load providers.");
        }

        const providers = await response.json();

        providersList.replaceChildren();

        if (providers.length === 0) {
            const message = document.createElement("p");
            message.textContent = "No providers available.";

            providersList.appendChild(message);
            return;
        }

        providers.forEach(function(provider) {
            const card = document.createElement("div");
            card.className = "provider-card";

            const avatar = document.createElement("div");
            avatar.className = "provider-avatar";
            avatar.textContent = "👨‍🔧";

            const name = document.createElement("h3");
            name.textContent = provider.name;

            const service = document.createElement("p");
            service.className = "provider-skill";
            service.textContent = provider.service;

            const experience = document.createElement("p");
            experience.textContent =
                "Experience: " + provider.experience + " years";

            const location = document.createElement("p");
            location.textContent = "📍 " + provider.location;

            const button = document.createElement("button");
            button.textContent = "Contact Provider";

            button.addEventListener("click", function() {
                contactProvider(provider.name, provider.service);
            });

            card.append(
                avatar,
                name,
                service,
                experience,
                location,
                button
            );

            providersList.appendChild(card);
        });

    } catch (error) {
        console.error("Providers loading error:", error);

        providersList.textContent =
            "Providers load nahi ho paaye. Backend check karo.";
    }
}


// ========================================
// 9. INITIALIZE ALL EVENT LISTENERS
// ========================================

document.addEventListener("DOMContentLoaded", function() {

    // Login / Signup demo
    const authForm = document.getElementById("authForm");

    if (authForm) {
        authForm.addEventListener("submit", function(event) {
            event.preventDefault();

            const message = document.getElementById("authMessage");

            if (message) {
                message.textContent =
                    "Demo only: real login/signup ke liye backend connect karna hoga.";
            }
        });
    }

    // Save booking to MySQL
    const bookingForm = document.getElementById("bookingForm");

    if (bookingForm) {
        bookingForm.addEventListener("submit", async function(event) {
            event.preventDefault();

            const name =
                document.getElementById("customerName").value.trim();

            const phone =
                document.getElementById("customerPhone").value.trim();

            const address =
                document.getElementById("customerAddress").value.trim();

            const date =
                document.getElementById("bookingDate").value;

            const service =
                document.getElementById("bookingService").value;

            const result =
                document.getElementById("bookingResult");

            if (!name || !address || !service || !date ||
                !/^[0-9]{10}$/.test(phone)) {

                result.textContent =
                    "Please enter your name, address, service, date and a valid 10-digit phone number.";

                return;
            }

            const providerMap = {
                "Electrician": 1,
                "Plumber": 2,
                "Computer Repair": 3,
                "Home Tutor": 4
            };

            const providerId = providerMap[service];

            if (!providerId) {
                result.textContent = "Please select a valid service.";
                return;
            }

            const submitButton = bookingForm.querySelector(
                'button[type="submit"]'
            );

            if (submitButton) submitButton.disabled = true;

            result.textContent = "Saving booking...";

            try {
                const response = await fetch(
                    "http://localhost:3000/api/bookings",
                    {
                        method: "POST",

                        headers: {
                            "Content-Type": "application/json"
                        },

                        body: JSON.stringify({
                            user_id: 1,
                            provider_id: providerId,
                            booking_date: date
                        })
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.message || "Booking could not be saved."
                    );
                }

                // Save customer details locally for the My Bookings UI.
                const bookings = getSavedBookings();

                bookings.push({
                    id: data.booking_id,
                    name: name,
                    phone: phone,
                    address: address,
                    service: service,
                    date: date,
                    status: "Pending"
                });

                localStorage.setItem(
                    "workNestBookings",
                    JSON.stringify(bookings)
                );

                result.textContent =
                    "Booking saved successfully! Booking ID: " +
                    data.booking_id;

                showBookings();

                // Keep the success message visible.
                bookingForm.reset();

            } catch (error) {
                console.error("Booking error:", error);

                result.textContent =
                    error.message ||
                    "Booking save nahi ho paayi. Backend check karo.";
            } finally {
                if (submitButton) submitButton.disabled = false;
            }
        });
    }

    // Reviews
    const reviewForm = document.getElementById("reviewForm");

    if (reviewForm) {
        document.querySelectorAll("#starRating .star")
            .forEach(function(star) {
                star.addEventListener("click", function() {
                    updateStars(Number(star.dataset.rating));
                });
            });

        reviewForm.addEventListener("submit", function(event) {
            event.preventDefault();

            const name =
                document.getElementById("reviewName").value.trim();

            const service =
                document.getElementById("reviewService").value;

            const text =
                document.getElementById("reviewText").value.trim();

            const message =
                document.getElementById("reviewMessage");

            if (!name || !service || !text || selectedRating < 1) {
                if (message) {
                    message.textContent =
                        "Please fill in all fields and select a star rating.";
                }

                return;
            }

            const reviews = getSavedReviews();

            reviews.push({
                id: Date.now(),
                name: name,
                service: service,
                rating: selectedRating,
                text: text,
                date: new Date().toLocaleDateString()
            });

            try {
                localStorage.setItem(
                    "workNestReviews",
                    JSON.stringify(reviews)
                );
            } catch (error) {
                if (message) {
                    message.textContent =
                        "Could not save your review in this browser.";
                }

                return;
            }

            reviewForm.reset();
            updateStars(0);

            if (message) {
                message.textContent = "Review saved successfully!";
            }

            showReviews();
        });
    }

    // Initial page loading
    showBookings();
    showReviews();
    loadProvidersFromDatabase();
});
// Protect User Dashboard
if (window.location.pathname.endsWith("user-dashboard.html")) {
    if (localStorage.getItem("workNestLoggedIn") !== "user") {
        window.location.replace("index.html");
    }
}

// Protect Provider Dashboard
if (window.location.pathname.endsWith("provider-dashboard.html")) {
    if (localStorage.getItem("workNestLoggedIn") !== "provider") {
        window.location.replace("index.html");
    }
}
