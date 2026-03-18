// Sincrona

/* function obtenerDatos(){
    // obtener datos
    console.log("Obteniendo Datos")
} */

//obtenerDatos() // Obteniendo Datos
//console.log("Fin del Programa") // Fin del Programa


// Asincrona
/* async function obtenerDatosAsync(){
    // obtener datos de manera asincrona (await)
    console.log("Obteniendo Datos")
} */

//obtenerDatosAsync() //
//console.log("Fin del Programa")
// Fin del programa
// Obteniendo Datos


const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
        //resolve("Tarea Finalizada Correctamente")
        reject("La tarea ha fallado...")
    }, 5000)
})

promise.then((resultado) => { // Caso de Exito
    console.log(resultado)
}).catch((error) => {
    console.log(error)
})

console.log(promise)
console.log("fin programa")

// url (string) = recurso al cual queremos acceder
// opciones (object) = configuraciones para la consulta a realizar
/* 
opciones = {
    method: GET, // GET, POST, PUT, DELETE
    body: data (string), // POST, PUT
    headers: {
        'Content-Type': 'application/json'
    }
}
*/

function obtenerUsuarios(){

    fetch("https://jsonplaceholder.typicode.com/users", {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json'
        }
    })
    .then((response) => { // recibir la respuesta de la consulta o peticion
        console.log(response)
        if (response.status === 404) throw Error('La pagina que estas consultado no existe')
            return response.json()
    })
    .then((datos) => { 
        console.log(datos)
    })
    .catch((error) => {
        console.log(error.message)
    })
}
function obtenerPublicaciones(){

    fetch("https://jsonplaceholder.typicode.com/posts", {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json'
        }
    })
    .then((response) => { // recibir la respuesta de la consulta o peticion
        console.log(response)
        if (response.status === 404) throw Error('La pagina que estas consultado no existe')
            return response.json()
    })
    .then((datos) => { 
        console.log(datos)
    })
    .catch((error) => {
        console.log(error.message)
    })
}

obtenerPublicaciones()
obtenerUsuarios()
