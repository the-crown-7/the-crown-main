// ১. Global variable dynamic tracking er jonne
window.currentServiceSubject = "New Corporate Enquiry";

// ২. Automatic dynamic openPopup function
window.openPopup = function(serviceName) {
    // Jodi manually kono nam dewa thake (argument e)
    if (typeof serviceName === 'string' && serviceName.trim() !== '') {
        window.currentServiceSubject = serviceName + " Enquiry";
    } else {
        // AUTOMATIC JUGAD: Click kora button theke heading er nam automatic tule nebe
        try {
            var clickedButton = window.event ? (window.event.target || window.event.srcElement) : null;
            if (clickedButton) {
                // Button er parent card body ba card khujbe
                var cardBody = clickedButton.closest('.card-body') || clickedButton.parentElement;
                if (cardBody) {
                    var heading = cardBody.querySelector('h4');
                    if (heading) {
                        window.currentServiceSubject = heading.innerText.trim() + " Enquiry";
                    } else {
                        window.currentServiceSubject = "New Corporate Enquiry";
                    }
                }
            } else {
                window.currentServiceSubject = "New Corporate Enquiry";
            }
        } catch (err) {
            window.currentServiceSubject = "New Corporate Enquiry";
        }
    }

    // Form open korar logic (id: enquiryPopup jeta tomar digital-services.html e achhe)
    var popup = document.getElementById('enquiryPopup');
    var modal = document.getElementById('enquiryModal');
    
    if (popup) {
        popup.style.display = "flex";
    } else if (modal) {
        modal.style.display = "flex";
    }
};

window.closePopup = function() {
    var popup = document.getElementById('enquiryPopup');
    var modal = document.getElementById('enquiryModal');
    
    if (popup) popup.style.display = "none";
    if (modal) modal.style.display = "none";
};

// Backup support handles
window.openModal = function(serviceName) { window.openPopup(serviceName); };
window.closeModal = function() { window.closePopup(); };

// Overlay clear click
window.onclick = function(event) {
    var popup = document.getElementById('enquiryPopup');
    var modal = document.getElementById('enquiryModal');
    if (event.target == popup) { popup.style.display = "none"; }
    if (event.target == modal) { modal.style.display = "none"; }
};

// ৩. Form Submit function
window.handleFormSubmit = function(e) {
    e.preventDefault();

    var companyPhoneNumber = "919147367703"; 

    var nameEl = document.getElementById('client_name');
    var phoneEl = document.getElementById('client_phone');
    var messageEl = document.getElementById('client_message');
    var emailEl = document.getElementById('client_email');

    var name = nameEl ? nameEl.value : "N/A";
    var phone = phoneEl ? phoneEl.value : "N/A";
    var message = messageEl ? messageEl.value : "N/A";
    var email = emailEl ? emailEl.value : "N/A";

    // Text output formatting code
    var encodedMessage = "--- " + window.currentServiceSubject.toUpperCase() + " ---%0A%0A" + 
                           "Name: " + encodeURIComponent(name) + "%0A" + 
                           "Email: " + encodeURIComponent(email) + "%0A" + 
                           "Phone: " + encodeURIComponent(phone) + "%0A" + 
                           "Message: " + encodeURIComponent(message);
                           
    var whatsappURL = "https://wa.me/" + companyPhoneNumber + "?text=" + encodedMessage;

    window.open(whatsappURL, '_blank');

    window.closePopup();
    if (e.target) {
        e.target.reset();
    }
};

// Controls Reveal Animations & Gallery Cards
document.addEventListener("DOMContentLoaded", () => {
    const revealElements = document.querySelectorAll('.reveal');
    const checkReveal = () => {
        revealElements.forEach(el => {
            const boxTop = el.getBoundingClientRect().top;
            if(boxTop < window.innerHeight * 0.85) {
                el.classList.add('active');
            }
        });
    };
    window.addEventListener('scroll', checkReveal);
    checkReveal();

    // Gallery view box script
    var galleryCards = document.querySelectorAll('.gallery-item'); 
    var modal = document.getElementById('imagePreviewModal');
    var modalImg = document.getElementById('previewTargetImg');
    var closeBtn = document.querySelector('.preview-close');

    if (galleryCards && modal && modalImg) {
        galleryCards.forEach(card => {
            card.style.cursor = 'pointer'; 
            card.addEventListener('click', function() {
                var bg = this.style.backgroundImage;
                if (bg) {
                    var url = bg.slice(4, -1).replace(/"/g, "").replace(/'/g, "");
                    modalImg.src = url;
                    modal.style.display = 'flex';
                }
            });
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            modal.style.display = 'none';
        });
    }
});

document.addEventListener("DOMContentLoaded", function () {
    const lightbox = document.getElementById("universalLightbox");
    const lightboxImg = document.getElementById("uniLightboxImg");
    const closeBtn = document.querySelector(".uni-close");

    // Apnar dynamic card lists tracking wrapper target queries
    const imagesToBind = document.querySelectorAll(".catalog-grid img, .content-card img, img");

    imagesToBind.forEach(img => {
        // Modal frame standard bypass attributes filter rules
        if(img.id === "uniLightboxImg") return;

        img.addEventListener("click", function () {
            lightbox.style.display = "block";
            lightboxImg.src = this.src;
            lightboxImg.classList.remove("zoomed"); // opening state standard zoom tracking filter
            document.body.style.overflow = "hidden"; // background window freezing
        });
    });

    // Desktop/Laptop Click-to-Zoom logic mapping
    lightboxImg.addEventListener("click", function (e) {
        // Checking device parameters to avoid scaling collision over mobile pinches
        if (window.innerWidth > 768) {
            e.stopPropagation(); // background structural auto-close bubble block tracking
            this.classList.toggle("zoomed");
        }
    });

    // Close button operations
    closeBtn.addEventListener("click", function () {
        lightbox.style.display = "none";
        document.body.style.overflow = "auto";
    });

    // Tapping outside background to exit overlay cleanly
    lightbox.addEventListener("click", function (e) {
        if (e.target !== lightboxImg && e.target !== closeBtn) {
            lightbox.style.display = "none";
            document.body.style.overflow = "auto";
        }
    });
});
// ফোনের স্ক্রল আর টাচ ডিটেক্ট করার জন্য একদম ডাইরেক্ট কোড
/* ১. পুরানো সব অটো-অ্যানিমেশন জোর করে বন্ধ করা */
let currentSlideIndex = 0;
const totalSlides = 5;
let slideInterval;

function showSlide(index) {
    const slideTrack = document.querySelector('.services-slider-track');
    const dots = document.querySelectorAll('.slider-dots .dot');

    if (!slideTrack) return; // সেফটি চেক

    if (index >= totalSlides) currentSlideIndex = 0;
    else if (index < 0) currentSlideIndex = totalSlides - 1;
    else currentSlideIndex = index;

    // জাভাস্ক্রিপ্ট দিয়ে স্লাইডটি আস্তে করে সরানো
    slideTrack.style.transform = `translateX(-${currentSlideIndex * (100 / totalSlides)}%)`;

    // ডটগুলো আপডেট করা
    if (dots.length > 0) {
        dots.forEach((dot, i) => {
            if (i === currentSlideIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }
}

// ডটে ক্লিক করলে কাজ করার ফাংশন
function currentSlide(index) {
    clearInterval(slideInterval); 
    showSlide(index);
    startSlideTimer(); 
}

// স্লাইড কতক্ষণ পর পর বদলাবে (এখানে ৫ সেকেন্ড দেওয়া আছে টেস্ট করার জন্য)
function startSlideTimer() {
    slideInterval = setInterval(() => {
        currentSlideIndex++;
        showSlide(currentSlideIndex);
    }, 5000); // ৫ সেকেন্ড (টেস্ট হয়ে গেলে ৫০০০ কেটে ৬০০০০ করে দিও)
}

// পেজ লোড হওয়ার সাথে সাথে কোড রান করানোর মাস্টার ট্রিক
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        showSlide(currentSlideIndex);
        startSlideTimer();
    });
} else {
    showSlide(currentSlideIndex);
    startSlideTimer();
}
// 🎯 ৫-কার্ড ওয়ান-ওয়ে ফরোয়ার্ড স্লাইড লজিক
