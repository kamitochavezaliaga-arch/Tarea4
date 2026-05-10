/* =========================
   REGISTER SYSTEM - FINAL VERSION
========================= */

const registerForm =
    document.getElementById("registerForm");

const passwordInput =
    document.getElementById("registerPassword");

const strengthBar =
    document.getElementById("strengthBar");

const strengthText =
    document.getElementById("strengthText");

/* RULE ELEMENTS */

const ruleLength = document.getElementById("ruleLength");
const ruleUpper = document.getElementById("ruleUpper");
const ruleLower = document.getElementById("ruleLower");
const ruleNumber = document.getElementById("ruleNumber");
const ruleSpecial = document.getElementById("ruleSpecial");

/* =========================
   PASSWORD VALIDATION
========================= */

function checkPassword(password) {

    const hasLength = password.length >= 8;
    const hasUpper = /[A-Z]/.test(password);
    const hasLower = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecial = /[^A-Za-z0-9]/.test(password);

    return {
        hasLength,
        hasUpper,
        hasLower,
        hasNumber,
        hasSpecial,
        valid: hasLength && hasUpper && hasLower && hasNumber && hasSpecial
    };
}

/* =========================
   UPDATE UI (BAR + RULES)
========================= */

function updateUI(result) {

    // RULES VISUAL
    updateRule(ruleLength, result.hasLength);
    updateRule(ruleUpper, result.hasUpper);
    updateRule(ruleLower, result.hasLower);
    updateRule(ruleNumber, result.hasNumber);
    updateRule(ruleSpecial, result.hasSpecial);

    // STRENGTH SCORE (0 - 5)
    let score = 0;

    if (result.hasLength) score++;
    if (result.hasUpper) score++;
    if (result.hasLower) score++;
    if (result.hasNumber) score++;
    if (result.hasSpecial) score++;

    let percent = (score / 5) * 100;

    strengthBar.style.width = percent + "%";

    // COLORS + TEXT
    if (score <= 2) {

        strengthBar.style.background = "#ef4444";
        strengthText.textContent = "Contraseña débil";
        strengthText.style.color = "#ef4444";

    } else if (score <= 4) {

        strengthBar.style.background = "#f59e0b";
        strengthText.textContent = "Contraseña media";
        strengthText.style.color = "#f59e0b";

    } else {

        strengthBar.style.background = "#22c55e";
        strengthText.textContent = "Contraseña segura";
        strengthText.style.color = "#22c55e";
    }
}

/* =========================
   RULE VISUAL UPDATE
========================= */

function updateRule(rule, valid) {

    if (!rule) return;

    rule.style.color = valid ? "#22c55e" : "#94a3b8";

    const icon = rule.querySelector("i");

    if (icon) {

        icon.className = valid
            ? "fa-solid fa-circle-check"
            : "fa-solid fa-circle";

    }
}

/* =========================
   LIVE PASSWORD INPUT
========================= */

if (passwordInput) {

    passwordInput.addEventListener("input", () => {

        const result = checkPassword(passwordInput.value);

        updateUI(result);

    });

}

/* =========================
   FORM SUBMIT
========================= */

if (registerForm) {

    registerForm.addEventListener("submit", (e) => {

        e.preventDefault();

        const name =
            document.getElementById("registerName").value.trim();

        const email =
            document.getElementById("registerEmail").value.trim();

        const password =
            passwordInput.value.trim();

        /* VALID NAME */
        if (name.length < 3) {

            return Swal.fire({
                icon: "warning",
                title: "Nombre inválido",
                text: "Debe tener al menos 3 caracteres"
            });

        }

        /* PASSWORD CHECK */
        const result = checkPassword(password);

        if (!result.valid) {

            return Swal.fire({
                icon: "error",
                title: "Contraseña insegura",
                text: "Completa todos los requisitos de seguridad"
            });

        }

        /* GET USERS */
        let users =
            JSON.parse(localStorage.getItem("users")) || [];

        /* CHECK EMAIL EXISTS */
        const exists = users.some(user => user.email === email);

        if (exists) {

            return Swal.fire({
                icon: "warning",
                title: "Correo ya registrado",
                text: "Usa otro correo electrónico"
            });

        }

        /* CREATE USER */
        const newUser = {
            id: Date.now(),
            name,
            email,
            password
        };

        users.push(newUser);

        localStorage.setItem("users", JSON.stringify(users));

        /* SUCCESS MESSAGE */
        Swal.fire({
            icon: "success",
            title: "Cuenta creada",
            text: "Redirigiendo al login...",
            timer: 2000,
            showConfirmButton: false
        });

        /* REDIRECT */
        setTimeout(() => {
            window.location.href = "login.html";
        }, 2000);

    });

}