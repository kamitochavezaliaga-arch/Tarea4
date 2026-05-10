/* =========================
   LOGIN SYSTEM - NOVABLOG
========================= */

const loginForm =
    document.getElementById("loginForm");

const emailInput =
    document.getElementById("loginEmail");

const passwordInput =
    document.getElementById("loginPassword");

const rememberMe =
    document.getElementById("rememberMe");

/* =========================
   CHECK LOGIN
========================= */

if (loginForm) {

    loginForm.addEventListener("submit", (e) => {

        e.preventDefault();

        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();

        /* =========================
           GET USERS
        ========================= */

        const users =
            JSON.parse(localStorage.getItem("users")) || [];

        /* =========================
           FIND USER
        ========================= */

        const userFound =
            users.find(user =>
                user.email === email &&
                user.password === password
            );

        /* =========================
           LOGIN VALIDATION
        ========================= */

        if (!userFound) {

            Swal.fire({
                icon: "error",
                title: "Acceso denegado",
                text: "Correo o contraseña incorrectos"
            });

            return;
        }

        /* =========================
           SAVE SESSION (OPTIONAL)
        ========================= */

        if (rememberMe && rememberMe.checked) {

            localStorage.setItem(
                "loggedUser",
                JSON.stringify(userFound)
            );

        } else {

            sessionStorage.setItem(
                "loggedUser",
                JSON.stringify(userFound)
            );

        }

        /* =========================
           SUCCESS LOGIN
        ========================= */

        Swal.fire({
            icon: "success",
            title: "Bienvenido",
            text: `Hola ${userFound.name}`,
            showConfirmButton: false,
            timer: 1500
        });

        /* =========================
           REDIRECT DASHBOARD / HOME
        ========================= */

        setTimeout(() => {

            window.location.href =
                "index.html"; // cambia si tienes dashboard

        }, 1500);

    });
}

/* =========================
   AUTO LOGIN (OPTIONAL)
========================= */

window.addEventListener("DOMContentLoaded", () => {

    const savedUser =
        JSON.parse(localStorage.getItem("loggedUser")) ||
        JSON.parse(sessionStorage.getItem("loggedUser"));

    if (savedUser && emailInput) {

        emailInput.value = savedUser.email;

    }

});