const btnSider = document.getElementById('btn-sider');
const sider = document.getElementById('sider');

btnSider.onclick = (e) => {
    e.stopPropagation();

    const isOpen = sider.classList.toggle("show");

    const icon = btnSider.querySelector('i') ;

    if (isOpen){
        icon.classList.replace("fa-bars", "fa-close");
    }else{
        icon.classList.replace("fa-close", "fa-bars");
    }
}

const searchBtn = document.getElementById('btn-search');
const searchBarContainer = document.getElementById('co-search');
// const sideNavBar = document.getElementById('side-nav');

searchBtn.addEventListener('click', () => {
    const isOpen = searchBarContainer.classList.toggle('open');
    // isOpen = sideNavBar.classList.toggle('active');

    const searchIcon = searchBtn.querySelector('i') ;

    if (isOpen){
        searchIcon.classList.replace("fa-search", "fa-close");
    }else{
        searchIcon.classList.replace("fa-close", "fa-search");
    }

    if (searchBarContainer.classList.contains('open')) {
        searchBarContainer.querySelector('input').focus();
    }
});

document.onclick = (e) =>{
    if (!sider.contains(e.target) && !btnSider.contains(e.target)) {
        sider.classList.remove("show");
        
        const icon = btnSider.querySelector('i') || btnSider;
        icon.classList.replace("fa-close", "fa-bars");
    }
}
const backToTopButton = document.getElementById("backToTop");

window.onscroll = function() {
    if (window.pageYOffset > window.innerHeight) {
        backToTopButton.classList.add("show");
    } else {
        backToTopButton.classList.remove("show");
    }
}
document.addEventListener("DOMContentLoaded", () => {
    const headers = document.querySelectorAll('.accordion-header');

    headers.forEach(header => {
        header.addEventListener('click', function() {
            const parent = this.parentElement; // الوصول لـ .list
            const isOpen = parent.classList.contains('active');

            // إغلاق الكل أولاً (اختياري لجعل واحد فقط يفتح)
            document.querySelectorAll('.list').forEach(item => {
                item.classList.remove('active');
                const span = item.querySelector('.accordion-header span');
                if (span) span.innerText = '+';
            });

            // إذا لم يكن مفتوحاً، افتحه
            if (!isOpen) {
                parent.classList.add('active');
                this.querySelector('span').innerText = '-';
            }
        });
    });
});

let slideIndex = 0;
showSlides();

// وظيفة التقليب التلقائي
function showSlides() {
    let i;
    let slides = document.getElementsByClassName("slide");
    let dots = document.getElementsByClassName("dot");
    
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";  
    }
    
    slideIndex++;
    if (slideIndex > slides.length) {slideIndex = 1}    
    
    for (i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active", "");
    }
    
    slides[slideIndex-1].style.display = "block";  
    dots[slideIndex-1].className += " active";
    
    setTimeout(showSlides, 4000); // يتغير كل 4 ثوانٍ
}

// وظيفة عند الضغط على النقاط
function currentSlide(n) {
    slideIndex = n - 1;
    let slides = document.getElementsByClassName("slide");
    let dots = document.getElementsByClassName("dot");
    
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    for (let i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active", "");
    }
    
    slides[slideIndex].style.display = "block";
    dots[slideIndex].className += " active";
}