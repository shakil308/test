// product quantity selector js 
let plusBtn = document.querySelector(".plus-btn");
let minusBtn = document.querySelector(".minus-btn");
let qtyInput = document.querySelector(".qty-input");

plusBtn.addEventListener("click", function () {
    qtyInput.value = parseInt(qtyInput.value) + 1;
});

minusBtn.addEventListener("click", function () {
    if (qtyInput.value > 1) {
        qtyInput.value = parseInt(qtyInput.value) - 1;
    }
});

// product slider js 
var swiper = new Swiper(".mySwiper", {
    spaceBetween: 15,
    slidesPerView: 4,
    freeMode: true,
    watchSlidesProgress: true,
    breakpoints: {
        0: {
            direction: "vertical",
            slidesPerView: 4
        },
        768: {
            direction: "horizontal",
            slidesPerView: 4
        }
    }
});
var swiper2 = new Swiper(".mySwiper2", {
    spaceBetween: 15,
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
    thumbs: {
        swiper: swiper,
    },
});


// video play js 
document.querySelectorAll(".top-part").forEach(top => {
    const video = top.querySelector("video");
    const btn = top.querySelector(".play-btn");

    [video, btn].forEach(el =>
        el.addEventListener("click", () => {
            if (video.paused) {
                video.play();
                btn.style.display = "none";
            } else {
                video.pause();
                btn.style.display = "flex";
            }
        })
    );
});


// testimonial slider 
var swiper = new Swiper(".testSlider", {
    slidesPerView: 1.1,
    spaceBetween: 15,
    loop: true,
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    breakpoints: {
        360: { slidesPerView: 1, spaceBetween: 20 },
        640: { slidesPerView: 2, spaceBetween: 20 },
        768: { slidesPerView: 2, spaceBetween: 20 },
        990: { slidesPerView: 3, spaceBetween: 20 },
        1024: { slidesPerView: 4, spaceBetween: 20 },
    },
});