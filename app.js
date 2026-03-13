
const btnCar = document.getElementById("btn");
btnCar.addEventListener("click", ()=> {
    fetch('https://jsonplaceholder.typicode.com/users')
    .then(response => response.json())
    .then(usuarios => {
        let datos = document.getElementById("usr");
        let texto = "";
       
        usuarios.forEach(usr => {
           // Option.value = usr.id;
            //Option.textContent = usr.name;
            texto += `<option value="${usr.id}">${usr.name}</option>`;
        });
        datos.innerHTML = texto;
    })
})


const menu = document.getElementById("usr");
menu.addEventListener("change", () => {

    fetch('https://jsonplaceholder.typicode.com/posts?userId='+ menu.value)
    .then(response => response.json()) 
    .then(posts => {
        let texto = "";
        posts.forEach(post => {
            texto +=    `<div class="card text-bg-light mb-3" style="max-width: 18rem;">
                            <div class="card-header">${post.email}</div>
                            <div class="card-body">
                            <h5 class="card-title">${post.title}</h5>
                            <p class="card-text">${post.body}</p>
                            <button class="btn btn-primary" type="submit" onclick = "Vercom(${post.id})">Ver comentarios</button>
                            <button class="btn btn-primary" onclick = "ocultar(${post.id})">Ocultar</button>
                            <div id="comentarios${post.id}"></div>
                            </div>
                            <form>
                            <div class="mb-3">
                            <label class="form-label">Escribe un comentario</label>
                            <input type="text" class="form-control" id="comentario${post.id}">
                            </div>

                            <button type="button" class="btn btn-primary" onclick="agregarCom(${post.id})">
                            Subir
                            </button>
                            </form>
                            </div>
                        </div>`;

        });
        let div = document.getElementById("midiv");
        div.innerHTML = texto;
    })
    
})

  
function Vercom(postId){
     
    fetch('https://jsonplaceholder.typicode.com/comments?postId='+ postId)
    .then(response => response.json()) 
    .then(comentarios => {
        let divcom = document.getElementById("comentarios"+ postId);
        let texto = "";
        comentarios.forEach(comentario => {
            texto +=    `<div class="card text-bg-light mb-3" style="max-width: 18rem;">
                            <div class="card-header">${comentario.email}</div>
                            <div class="card-body">
                            <h5 class="card-title">${comentario.name}</h5>
                            <p class="card-text">${comentario.body}</p>
                            </div>
                            
                        </div>`;
                    
        });
        divcom.innerHTML = texto;
    })
}

window.Vercom = Vercom;

function ocultar(postId){
    let divcom = document.getElementById("comentarios"+ postId); 
    fetch('https://jsonplaceholder.typicode.com/comments?postId='+ postId)
    .then(response => response.json()) 
    .then(comentarios => {
           divcom.innerHTML = "";
    })
    
}
window.ocultar = ocultar;

function agregarCom(postId){
    let comentario = document.getElementById("comentario"+postId).value;
    let divcom = document.getElementById("comentarios"+postId);

    let nuevoCom = `
        <div class="card text-bg-light mb-3" style="max-width: 18rem;">
            <div class="card-body">
                <p class="card-text">${comentario}</p>
            </div>
        </div>
    `;

    divcom.innerHTML += nuevoCom;
    document.getElementById("comentario"+postId).value = "";
}
window.agregarCom = agregarCom;