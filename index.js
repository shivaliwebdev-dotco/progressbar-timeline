// ==========================================
// Animate Timeline Cards
// ==========================================

const timelineItems = document.querySelectorAll(".timeline-item");

const timelineObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{

    threshold:0.2

});

timelineItems.forEach(item=>{

    timelineObserver.observe(item);

});



// ==========================================
// Animate Progress Bars
// ==========================================

const progressBars = document.querySelectorAll(".progress");

const progressObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            const progress = entry.target;

            progress.style.width = progress.dataset.width;

            progressObserver.unobserve(progress);

        }

    });

},{

    threshold:0.4

});

progressBars.forEach(bar=>{

    progressObserver.observe(bar);

});



// ==========================================
// Optional Hover Glow
// ==========================================

const cards = document.querySelectorAll(".content");

cards.forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transform="translateX(10px) scale(1.02)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="translateX(0px) scale(1)";

    });

});