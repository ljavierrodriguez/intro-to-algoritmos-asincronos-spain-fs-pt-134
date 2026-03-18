import React, { useEffect, useState } from 'react'

const App = () => {

    const [users, setUsers] = useState([])
    const [characters, setCharacters] = useState([])

    const [notas, setNotas] = useState([])

    useEffect(() => {
        obtenerUsuariosAsincrono()
        obtenerPersonajes()
    }, [])

    function obtenerUsuarios() {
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
                setUsers(datos) // Guardamos los datos en el estado del componente para poder manipularlos
            })
            .catch((error) => {
                console.log(error.message)
            })
    }

    async function obtenerUsuariosAsincrono() {
        try {

            const response = await fetch("https://jsonplaceholder.typicode.com/users", {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            })

            console.log(response)

            const datos = await response.json()

            console.log(datos)
            setUsers(datos) // Guardamos los datos en el estado del componente para poder manipularlos

        } catch (error) {
            console.log(error.message)
        }
    }

    const obtenerPersonajes = async () => {
        try {
            const response = await fetch('https://rickandmortyapi.com/api/character', {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            })
            console.log(response)
            const datos = await response.json() // convertimos los datos en json
            const { results } = datos // extraemos el atributo results del objeto datos
            console.log(results)
            setCharacters(results) // guardamos los datos en el estado para poder manipularlos

        } catch (error) {
            console.log(error.message)
        }
    }

    const createNote = nota => {
        fetch('http://localhost:3000/notas', {
            method: 'POST',
            body: JSON.stringify(nota), // convertimos los datos en string
            headers: {
                'Content-Type': 'application/json'
            }
        })
            .then((response) => response.json())
            .then((datos) => {
                console.log(datos)
                setNotas((notas) => [...notas, datos])
            })
            .catch((error) => console.log(error.message))
    }

    return (
        <div>
            <button className='btn btn-primary' onClick={obtenerUsuarios}>
                Obtener Usuarios
            </button>

            <button className="btn btn-warning" onClick={() => {
                createNote({ title: 'Mi segunda Nota'})
            }}>
                Crear Nota
            </button>

            <ul className='list-group w-50 mx-auto my-3'>
                {
                    users.map((user) => (
                        <li key={user?.id} className='list-group-item'>
                            {user?.name}
                        </li>
                    ))
                }
            </ul>

            <ul className='list-group w-50 mx-auto my-3'>
                {
                    characters.map((char) => (
                        <li key={char?.id} className='list-group-item'>
                            <img className='rounded-circle' width={50} height={50} src={char.image} />
                            <span className='mx-1'>{char?.name}</span>
                        </li>
                    ))
                }
            </ul>
        </div>
    )
}

export default App