/* =========================
   AUTHENTICATION SYSTEM
========================= */

const registerForm =
    document.getElementById("registerForm");

const loginForm =
    document.getElementById("loginForm");

const logoutBtn =
    document.getElementById("logoutBtn");

/* =========================
   REGISTER
========================= */

if(registerForm){

    registerForm.addEventListener("submit", (e)=>{

        e.preventDefault();

        const name =
            document.getElementById("registerName").value;

        const email =
            document.getElementById("registerEmail").value;

        const password =
            document.getElementById("registerPassword").value;

        let users = getData("users");

        const userExists = users.find(
            user => user.email === email
        );

        if(userExists){

            alert("El usuario ya existe");
            return;

        }

        const newUser = {

            id: Date.now(),

            name,
            email,
            password

        };

        users.push(newUser);

        saveData("users", users);

        alert("Cuenta creada correctamente");

        window.location.href = "login.html";

    });

}

/* =========================
   LOGIN
========================= */

if(loginForm){

    loginForm.addEventListener("submit", (e)=>{

        e.preventDefault();

        const email =
            document.getElementById("loginEmail").value;

        const password =
            document.getElementById("loginPassword").value;

        let users = getData("users");

        const user = users.find(

            user =>

                user.email === email &&
                user.password === password

        );

        if(!user){

            alert("Correo o contraseña incorrectos");
            return;

        }

        saveData("session", user);

        alert("Bienvenido " + user.name);

        window.location.href = "index.html";

    });

}

/* =========================
   LOGOUT
========================= */

if(logoutBtn){

    logoutBtn.addEventListener("click", ()=>{

        removeData("session");

        window.location.href = "login.html";

    });

}

/* =========================
   PROTECT ROUTES
========================= */

const currentUser = JSON.parse(
    localStorage.getItem("session")
);

const currentPage =
    window.location.pathname;

if(

    !currentUser &&

    !currentPage.includes("login.html") &&
    !currentPage.includes("register.html")

){

    window.location.href = "login.html";

}