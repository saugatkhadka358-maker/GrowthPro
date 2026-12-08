// nav 
const section = document.querySelector(".section");
const navicon = document.querySelector("#navicon");
const navbtn = document.querySelector(".navbtn");
const navicon2 = document.querySelector("#navicon2");

navicon.addEventListener("click", ()=> {
   section.classList.add("active");
   navbtn.classList.add("active2");
});

navicon2.addEventListener("click", ()=> {
   section.classList.remove("active");
   navbtn.classList.remove("active2");
});

// homeVideo 
watchIntro = document.querySelector("#homebtn2");
const videoModal = document.querySelector("#videoModal");
const closeVideo = document.querySelector("#closeVideo");
const introVideo = document.querySelector("#introVideo");

watchIntro.addEventListener("click", ()=> {
   videoModal.classList.add("active4");
   introVideo.src = "images/business intro.mp4";
});

closeVideo.addEventListener("click", ()=> {
   videoModal.classList.remove("active4");
   introVideo.src = "";
});

// moreService 
const servicesButtons = document.querySelectorAll(".service-btn");
servicesButtons.forEach((button)=> {
   button.addEventListener("click", ()=> {
      const details = button.previousElementSibling;
      details.classList.toggle("active3");
      button.textContent = details.classList.contains("active3")?" show less": "Learn More";
   });
});

// achivement number 
const counters = document.querySelectorAll("[data-target]");
const counterObserver = new IntersectionObserver((entries)=> {
   entries.forEach((entry)=> {
      if(entry.isIntersecting) {
         const counter = entry.target;
         const target = Number(counter.dataset.target);
         let count = 0;
         const increment = Math.ceil(target/100);
         const timer = setInterval(()=> {
            count += increment;
             if(count >= target){
                    count = target;
            clearInterval(timer);
             }
          counter.textContent = count;
         },30);
         counterObserver.unobserve(counter);
      }
   });
});
counters.forEach((counter)=> {
   counterObserver.observe(counter);
});

// contact form 
const contactForm = document.querySelector("#contactForm");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");
const formError = document.querySelector("#formError");

contactForm.addEventListener("submit", (event)=> {
   event.preventDefault();
   if(nameInput.value.trim() === "") {
      formError.textContent = "Enter your name.";
      formError.style.color = "red";
      return;
   }

   if(emailInput.value.trim() === "") {
      formError.textContent = "Enter a your email.";
      formError.style.color = "red";
      return;
   }

   if(messageInput.value.trim() === "") {
      formError.textContent = "Enter your message.";
      formError.style.color = "red";
      return;
   }

   formError.textContent = "Your message has been received!";
      formError.style.color = "green";
});

// section reveal 
const revealElements = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver((entries)=> {
   entries.forEach((entry)=> {
      if(entry.isIntersecting) {
         entry.target.classList.add("show");
         revealObserver.unobserve(entry.target);
      }
   });
}, {
   threshold: 0.15
});

revealElements.forEach((element)=> {
   revealObserver.observe(element);
});

// copyright Year 
const copyrightYear = document.querySelector("#copyrightYear");
copyrightYear.textContent = new Date().getFullYear();




