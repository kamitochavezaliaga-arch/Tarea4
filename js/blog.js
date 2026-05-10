/* =========================
   BLOG SYSTEM PREMIUM
========================= */

const postForm =
    document.getElementById("postForm");

const postsContainer =
    document.getElementById("postsContainer");

const postDetail =
    document.getElementById("postDetail");

/* =========================
   IMAGE MODE SYSTEM
========================= */

const urlModeBtn =
    document.getElementById("urlModeBtn");

const localModeBtn =
    document.getElementById("localModeBtn");

const urlInputGroup =
    document.getElementById("urlInputGroup");

const localInputGroup =
    document.getElementById("localInputGroup");

let imageMode = "url";

/* URL MODE */

if(urlModeBtn){

    urlModeBtn.addEventListener("click", ()=>{

        imageMode = "url";

        urlModeBtn.classList.add("active");

        localModeBtn.classList.remove("active");

        urlInputGroup.classList.remove("hidden");

        localInputGroup.classList.add("hidden");

    });

}

/* LOCAL MODE */

if(localModeBtn){

    localModeBtn.addEventListener("click", ()=>{

        imageMode = "local";

        localModeBtn.classList.add("active");

        urlModeBtn.classList.remove("active");

        localInputGroup.classList.remove("hidden");

        urlInputGroup.classList.add("hidden");

    });

}

/* =========================
   CREATE POST
========================= */

if(postForm){

    postForm.addEventListener("submit", async (e)=>{

        e.preventDefault();

        const title =
            document.getElementById("title")
            .value
            .trim();

        const imageUrl =
            document.getElementById("image")
            .value
            .trim();

        const imageFile =
            document.getElementById("imageFile")
            .files[0];

        const content =
            document.getElementById("content")
            .value
            .trim();

        /* =========================
           VALIDATIONS
        ========================= */

        if(title.length < 5){

            Swal.fire({

                icon:"warning",

                title:"Título demasiado corto",

                text:"Mínimo 5 caracteres"

            });

            return;

        }

        if(content.length < 20){

            Swal.fire({

                icon:"warning",

                title:"Contenido demasiado corto",

                text:"Mínimo 20 caracteres"

            });

            return;

        }

        /* =========================
           IMAGE SYSTEM
        ========================= */

        let image = "";

        /* URL MODE */

        if(imageMode === "url"){

            if(!imageUrl){

                Swal.fire({

                    icon:"warning",

                    title:"Imagen requerida",

                    text:"Ingresa una URL de imagen"

                });

                return;

            }

            image = imageUrl;

        }

        /* LOCAL MODE */

        if(imageMode === "local"){

            if(!imageFile){

                Swal.fire({

                    icon:"warning",

                    title:"Imagen requerida",

                    text:"Selecciona una imagen local"

                });

                return;

            }

            image =
                await convertToBase64(imageFile);

        }

        /* =========================
           USER SESSION
        ========================= */

        const currentUser =
            JSON.parse(
                localStorage.getItem("session")
            );

        if(!currentUser){

            Swal.fire({

                icon:"error",

                title:"Sesión no encontrada",

                text:"Debes iniciar sesión"

            });

            return;

        }

        let posts = getData("posts");

        /* =========================
           NEW POST
        ========================= */

        const newPost = {

            id: Date.now(),

            title,
            image,
            content,

            author: currentUser.name,

            date:
                new Date().toLocaleDateString(

                    "es-PE",

                    {

                        year:"numeric",
                        month:"long",
                        day:"numeric"

                    }

                )

        };

        posts.unshift(newPost);

        saveData("posts", posts);

        /* =========================
           SUCCESS
        ========================= */

        Swal.fire({

            icon:"success",

            title:"Publicación creada",

            text:"Tu publicación fue guardada correctamente",

            showConfirmButton:false,

            timer:1800

        });

        postForm.reset();

        imageMode = "url";

        urlModeBtn.classList.add("active");

        localModeBtn.classList.remove("active");

        urlInputGroup.classList.remove("hidden");

        localInputGroup.classList.add("hidden");

        renderPosts();

    });

}

/* =========================
   CONVERT IMAGE BASE64
========================= */

function convertToBase64(file){

    return new Promise((resolve,reject)=>{

        const reader =
            new FileReader();

        reader.readAsDataURL(file);

        reader.onload = ()=>{

            resolve(reader.result);

        };

        reader.onerror = error =>{

            reject(error);

        };

    });

}

/* =========================
   RENDER POSTS
========================= */

function renderPosts(){

    if(!postsContainer) return;

    const posts =
        getData("posts");

    postsContainer.innerHTML = "";

    /* EMPTY STATE */

    if(posts.length === 0){

        postsContainer.innerHTML = `

            <div class="empty-posts">

                <i class="fa-solid fa-newspaper"></i>

                <h2>No hay publicaciones</h2>

                <p>
                    Crea tu primera publicación premium.
                </p>

            </div>

        `;

        return;

    }

    /* LOOP POSTS */

    posts.forEach(post => {

        postsContainer.innerHTML += `

            <div
                class="post-card"
                data-aos="fade-up"
            >

                <img
                    src="${post.image}"
                    alt="${post.title}"
                >

                <div class="post-content">

                    <div class="post-meta">

                        <span>

                            <i class="fa-solid fa-user"></i>

                            ${post.author}

                        </span>

                        <span>

                            <i class="fa-solid fa-calendar"></i>

                            ${post.date}

                        </span>

                    </div>

                    <h3>${post.title}</h3>

                    <p>

                        ${post.content.substring(0,120)}...

                    </p>

                    <div class="post-actions">

                        <a
                            href="post.html?id=${post.id}"
                            class="view-btn"
                        >

                            Ver Más

                        </a>

                        <button
                            class="edit-btn"
                            onclick="editPost(${post.id})"
                        >

                            Editar

                        </button>

                        <button
                            class="delete-btn"
                            onclick="deletePost(${post.id})"
                        >

                            Eliminar

                        </button>

                    </div>

                </div>

            </div>

        `;

    });

}

renderPosts();

/* =========================
   DELETE POST
========================= */

function deletePost(id){

    Swal.fire({

        title:"¿Eliminar publicación?",

        text:"Esta acción no se puede deshacer",

        icon:"warning",

        showCancelButton:true,

        confirmButtonColor:"#7c3aed",

        cancelButtonColor:"#ef4444",

        confirmButtonText:"Sí, eliminar"

    }).then((result)=>{

        if(result.isConfirmed){

            let posts =
                getData("posts");

            posts =
                posts.filter(

                    post => post.id !== id

                );

            saveData("posts", posts);

            renderPosts();

            Swal.fire({

                icon:"success",

                title:"Publicación eliminada"

            });

        }

    });

}

/* =========================
   EDIT POST
========================= */

async function editPost(id){

    let posts =
        getData("posts");

    const post =
        posts.find(

            post => post.id === id

        );

    const { value: formValues } =
    await Swal.fire({

        title:"Editar publicación",

        html:

        `

        <input
            id="swalTitle"
            class="swal2-input"
            placeholder="Título"
            value="${post.title}"
        >

        <textarea
            id="swalContent"
            class="swal2-textarea"
            placeholder="Contenido"
        >${post.content}</textarea>

        <input
            id="swalImage"
            class="swal2-input"
            placeholder="Imagen URL"
            value="${post.image}"
        >

        `,

        focusConfirm:false,

        confirmButtonText:"Guardar Cambios",

        preConfirm:()=>{

            return {

                title:
                    document
                    .getElementById("swalTitle")
                    .value,

                content:
                    document
                    .getElementById("swalContent")
                    .value,

                image:
                    document
                    .getElementById("swalImage")
                    .value

            };

        }

    });

    if(formValues){

        post.title =
            formValues.title;

        post.content =
            formValues.content;

        post.image =
            formValues.image;

        saveData("posts", posts);

        renderPosts();

        Swal.fire({

            icon:"success",

            title:"Publicación actualizada"

        });

    }

}

/* =========================
   POST DETAIL
========================= */

function renderPostDetail(){

    if(!postDetail) return;

    const params =
        new URLSearchParams(
            window.location.search
        );

    const id =
        Number(params.get("id"));

    const posts =
        getData("posts");

    const post =
        posts.find(

            post => post.id === id

        );

    /* POST NOT FOUND */

    if(!post){

        postDetail.innerHTML = `

            <div class="empty-posts">

                <i class="fa-solid fa-circle-exclamation"></i>

                <h2>Publicación no encontrada</h2>

            </div>

        `;

        return;

    }

    /* RENDER DETAIL */

    postDetail.innerHTML = `

        <div class="post-detail">

            <img
                src="${post.image}"
                alt="${post.title}"
            >

            <div class="post-meta">

                <span>

                    <i class="fa-solid fa-user"></i>

                    ${post.author}

                </span>

                <span>

                    <i class="fa-solid fa-calendar"></i>

                    ${post.date}

                </span>

            </div>

            <h1>${post.title}</h1>

            <p>${post.content}</p>

        </div>

    `;

}

renderPostDetail();