const navbar= document.querySelector("[data-navbar]")
const navToggle = document.querySelector("[data-nav-toggle]")

navToggle.addEventListener("click",function(){
    navbar.classList.toggle("active")
})


const header = document.querySelector("[data-header]")

window.addEventListener("scroll", function(){
    header.classList[this.scrollY>50? "add":"remove"]("active")
})