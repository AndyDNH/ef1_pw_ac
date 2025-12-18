import axios from "axios";

let arregloFinal = [];

const obtenerAleatorios = () => {
    if (arregloFinal.length === 0) {
        let arreglo = [];
        for (let i = 0; i < 5; i++) {
            arreglo[i] = Math.floor(Math.random() * 100) + 1;
        }
        arregloFinal = arreglo;
    }else{
        console.log('arreglo lleno');
        
    }
}

const unicoPokemon = () => {
    obtenerAleatorios()
    let numeroAleatorio;
    numeroAleatorio =  Math.floor(Math.random() * 5);
    let pokemon = arregloFinal[numeroAleatorio]
    return pokemon;
}

const retirarPokemon = async () => {
    let pokemonSeleccionado =  unicoPokemon();
    let respuesta = axios.get(`https://pokeapi.co/api/v2/pokemon/${pokemonSeleccionado}`).then(res => res.data);
    return respuesta;
}

export const fachadaRetirarPokemon = async() => {
    return await retirarPokemon();
}