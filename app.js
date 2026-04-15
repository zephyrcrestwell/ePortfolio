
function openMenu(){
  const body = document.body

  body.classList.add("open")
}


function closeMenu(){
  const body = document.body

body.classList.remove("open")
}


// template_q6956q8 (email template)
// service_np700nl (service id)
// VC9iKcFHFqotZHLDa (public key)
async function sendEmail(event){
    event.preventDefault()
    const body = document.body;
    const loading = document.querySelector('.contact__form__loading');
    const form = document.querySelector(".contact__form")


    try{
        loading.classList.remove("hidden")
        
        console.log('loading')
        
        
           await emailjs.sendForm("service_np700nl", "template_q6956q8", event.target, "VC9iKcFHFqotZHLDa");
           
           // Loading state
           
           
               // Success state
               form.reset();
               loading.classList.add("hidden")
               body.classList.add("success-open")
               setTimeout(() => {
                   body.classList.remove("success-open")
               },5000)
               console.log('hey the email has been sent!');
    }
    catch{
  loading.classList.add("hidden");
  alert('An error has occured. Please try again later.')
    }
}