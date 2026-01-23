'use strict'



 const admissionDeadline = new Date("February 20, 2026 23:59:59").getTime();
    const countdown = document.getElementById("countdown");

    const timer = setInterval(() => {
        const now = new Date().getTime();
        const distance = admissionDeadline - now;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        if (distance < 0) {
            clearInterval(timer);
            countdown.textContent = "Admission has ended";
            countdown.style.color = "gray";
        } else {
            countdown.textContent = `Admission closes in ${days}d ${hours}h ${minutes}m ${seconds}s`;
        }
    }, 1000);



// ================== DOMContentLoaded ==================
document.addEventListener("DOMContentLoaded", () => {



    
    // End of DOMContentLoaded with hamburger menu

    const navLinks = document.getElementById('nav-links');
        const openMenu = document.getElementById('open-menu');
        const closeMenu = document.getElementById('close-menu');

        openMenu.addEventListener('click', () => {
            navLinks.classList.add('show');
            openMenu.style.display = 'none';
            closeMenu.style.display = 'block';
        });

        closeMenu.addEventListener('click', () => {
            navLinks.classList.remove('show');
            openMenu.style.display = 'block';
            closeMenu.style.display = 'none';
        });




    // ===== Countdown =====
    // const admissionDeadline = new Date("February 20, 2026 23:59:59").getTime();
    // const countdown = document.getElementById("countdown");

    // const timer = setInterval(() => {
    //     const now = new Date().getTime();
    //     const distance = admissionDeadline - now;

    //     const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    //     const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    //     const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    //     const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    //     if (distance < 0) {
    //         clearInterval(timer);
    //         countdown.textContent = "Admission has ended";
    //         countdown.style.color = "gray";
    //     } else {
    //         countdown.textContent = `Admission closes in ${days}d ${hours}h ${minutes}m ${seconds}s`;
    //     }
    // }, 1000);

    // ===== Form Validation for login  =====
    const form = document.getElementById('formcontainer');
    const fullname = document.getElementById('fullname');
    const email = document.getElementById('Email');
    const password = document.getElementById('password');
    const password1 = document.getElementById('password1');
    const phone = document.getElementById('phone');
    const phonepattern = /^\+?[1-9]\d{7,14}$/;

    const isValidEmail = email => {
        const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    };

    const setError = (element, message) => {
        const inputControl = element.parentElement;
        const errorDisplay = inputControl.querySelector('.error');
        errorDisplay.innerText = message;
        inputControl.classList.add('error');
        inputControl.classList.remove('success');
    };

    const setSuccess = element => {
        const inputControl = element.parentElement;
        const errorDisplay = inputControl.querySelector('.error');
        errorDisplay.innerText = '';
        inputControl.classList.add('success');
        inputControl.classList.remove('error');
    };

    const validateInputs = () => {
        const fullnameValue = fullname.value.trim();
        const emailValue = email.value.trim();
        const passwordValue = password.value.trim();
        const password1Value = password1.value.trim();
        const phoneValue = phone ? phone.value.trim() : "";

        if (fullnameValue === '') {
            setError(fullname, 'Full name is required');
        } else {
            setSuccess(fullname);
        }

        if (emailValue === '') {
            setError(email, 'Email is required');
        } else if (!isValidEmail(emailValue)) {
            setError(email, 'Provide a valid email address');
        } else {
            setSuccess(email);
        }

        if (phone && !phonepattern.test(phoneValue)) {
            document.getElementById("phoneError").textContent = "Enter a valid phone number";
        }

        if (passwordValue === '') {
            setError(password, 'Password is required');
        } else if (passwordValue.length < 8) {
            setError(password, 'Password must be at least 8 characters');
        } else {
            setSuccess(password);
        }

        if (password1Value === '') {
            setError(password1, 'Please confirm your password');
        } else if (password1Value !== passwordValue) {
            setError(password1, "Passwords don't match");
        } else {
            setSuccess(password1);
        }

        if (fullnameValue && isValidEmail(emailValue) && passwordValue === password1Value) {
            confirm("You have created an account successfully!");
        }
    };

    form.addEventListener('submit', e => {
        e.preventDefault();
        validateInputs();
    });

    //  FORM VALIDATION FOR FORM PAGE 
    const loginfor = document.getElementById('submitting-form');

    const alwaysvalid = email => {
         const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());

    }


     const goError = (element, message) => {
        const inputControl = element.parentElement;
        const errorDisplay = inputControl.querySelector('.error');
        errorDisplay.innerText = message;
        inputControl.classList.add('error');
        inputControl.classList.remove('success');
    };

    const goSuccess = element => {
        const inputControl = element.parentElement;
        const errorDisplay = inputControl.querySelector('.error');
        errorDisplay.innerText = '';
        inputControl.classList.add('success');
        inputControl.classList.remove('error');
    };





    const validateemail = email => {
        const emailValue = email.Value.email.trim ();

         if (emailValue === '') {
            goError(email, 'Email is required');
        } else if (!isValidEmail(emailValue)) {
            setError(email, 'Provide a valid email address');
        } else {
            goSuccess(email);
        }
        alert('verfication success')

   

    // const navLinks = document.getElementById('nav-links');
    //     const openMenu = document.getElementById('open-menu');
    //     const closeMenu = document.getElementById('close-menu');

    //     openMenu.addEventListener('click', () => {
    //         navLinks.classList.add('show');
    //         openMenu.style.display = 'none';
    //         closeMenu.style.display = 'block';
    //     });

    //     closeMenu.addEventListener('click', () => {
    //         navLinks.classList.remove('show');
    //         openMenu.style.display = 'block';
    //         closeMenu.style.display = 'none';
    //     });




}});

































// const loginform = document.getElementById("loginform").value.trim();
//  const Email = document.getElementById("Email").value.trim();
//  form.addEventListener('submit', e => {
//     e.preventDefault();
//     validateInputs();
// });
// const isEmail = email => {
//     const emailpattern = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
//     return emailpattern.test(String(email).toLowerCase());
// };
// if (email  =="") {
//     alert(email, "email is required") ;
// } else if (!emailpattern.test (email)) {
//     alert(email, "entered a valid email");
// } else {
//     alert("email verifed successfuly")

// } 




//rap doomcontent 
                    //========= count down code 
// document.getElementById("DOMContentLoaded", () => {

//     const admissionDeadline = newDate("february 20, 2026 23:59:59").getTime();
//     const countdown = document.getElementById("countdown") 


// const timer = setInterval(() => {
//     const now = new Date().getTime(); 
//     const distance = admissionDeadline - now;

//     const days =Math.floor(distance / (1000 * 60 * 60 * 24));
//     const hours = Math.floor(distance / (100 * 60 * 60 * 24   / (1000 * 60 * 60 ) ));
//     const minutes = Math.floor ((distance %  (100 * 60 * 60 ) )  / (1000 * 60) );
//     const seconds = Math.floor((distance %  (100* 60 ) )  / 1000   ) ;


//     if (distance <0 ) {
//         clearInterval(timer);
//         countdown.textContent = "Admission has ended ";
//         countdown.style.color = "gray";
//     }else {
//         countdown.textContent = `Admission closes in ${days} days,${hours}h ${minutes}m ${seconds}s `;

//     }


    
// }, 1000);

//============  form validation for login ====


// const formcontainer = document.getElementById('formcontainer');
// const fullname = document.getElementById('fullname');
// const email = document.getElementById('email');
// const password = document.getElementById('password');
// const password1 = document.getElementById('password1');

// form.addEventListener('submit', e => {
//     e.preventDefault();
//     validateInputs();
// });

// const setError = (element, message) => {
//     const inputControl = element.parentElement;
//     const errorDisplay = inputControl.querySelector('.error');

//     errorDisplay.innerText = message;
//     inputControl.classList.add('error');
//     inputControl.classList.remove('success');
// };

// const setSuccess = element => {
//     const inputControl = element.parentElement;
//     const errorDisplay = inputControl.querySelector('.error');

//     errorDisplay.innerText = '';
//     inputControl.classList.add('success');
//     inputControl.classList.remove('error');
// };

// const isValidEmail = email => {
//     const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
//     return re.test(String(email).toLowerCase());
// };
// const phonepattern = /^\+?[1-9]\d{7,14}$/;
//     if (!phonepattern.match()) {
//         document.getElementById("phoneError").textContent = 
//         "enter a valid phone number"
//     }


// const validateInputs = () => {
//     const fullnameValue = fullname.value.trim();
//     const emailValue = email.value.trim();
//     const passwordValue = password.value.trim();
//     const password1Value = password1.value.trim();

//     if (fullnameValue === '') {
//         setError(fullname, 'full name is required');
//     } else {
//         setSuccess(fullname);
//     }

//     if (emailValue === '') {
//         setError(email, 'Email is required');
//     } else if (!isValidEmail(emailValue)) {
//         setError(email, 'Provide a valid email address');
//     } else {
//         setSuccess(email);
//     }


//     if (passwordValue === '') {
//         setError(password, 'Password is required');
//     } else if (passwordValue.length < 8) {
//         setError(password, 'Password must be at least  one uppercase and 8 characters');
//         // setError(password, 'must have atleast one uppercase'); 
//     } else {
//         setSuccess(password);
//     }

//     if (password1Value === '') {
//         setError(password1, 'Please confirm your password');
//     } else if (password1Value !== passwordValue) {
//         setError(password1, "Passwords dosen't match");
//     } else {
//         setSuccess(password1);
//     }
// }; confirm("you have created account");


const form = document.getElementById('submitting-form');
const email = document.getElementById('Email');

// === Email validation regex ===
const isValidEmail = email => {
    const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
};

// === Error / Success helpers ===
const setError = (element, message) => {
    const inputControl = element.parentElement;
    const errorDisplay = inputControl.querySelector('.error');

    errorDisplay.innerText = message;
    inputControl.classList.add('error');
    inputControl.classList.remove('success');
};

const setSuccess = element => {
    const inputControl = element.parentElement;
    const errorDisplay = inputControl.querySelector('.error');

    errorDisplay.innerText = '';
    inputControl.classList.add('success');
    inputControl.classList.remove('error');
};

// === Validation Function ===
const validateInputs = () => {
    const emailValue = email.value.trim();

    if (emailValue === '') {
        setError(email, 'Email is required');
        return false;
    } else if (!isValidEmail(emailValue)) {
        setError(email, 'Please enter a valid email address');
        return false;
    } else {
        setSuccess(email);
        return true;
    }
};

// === Handle Form Submission ===
form.addEventListener('submit', e => {
    e.preventDefault();
    if (validateInputs()) {
        alert('Email verified successfully! Proceeding...');
       
    }
});















