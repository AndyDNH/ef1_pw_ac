<template>
  <div v-if="!acabaJuego" class="container">
    <div class="juego">
      <div class="puntajes">
        <h3>Puntaje: {{ puntaje }}</h3>
        <h3>Intento: {{ intento }}</h3>
      </div>
      <div class="imagenes">
        <img
          :src="img1 || 'https://dummyimage.com/250x250'"
          alt="No se puede mostrar"
        />
        <img
          :src="img2 || 'https://dummyimage.com/250x250'"
          alt="No se puede mostrar"
        />
        <img
          :src="img3 || 'https://dummyimage.com/250x250'"
          alt="No se puede mostrar"
        />

        <p>{{ pk1 }}</p>
        <p>{{ pk2 }}</p>
        <p>{{ pk3 }}</p>
      </div>

      <button @click="pokeAleatorio()">Jugar</button>
    </div>
  </div>
</template>

<script>
import { fachadaRetirarPokemon } from "@/clients/PokemonClient";
export default {
  props: {
    datosPuntaje: {
      type: Function,
      required: true,
    },
    acabaJuego: {
      type: Boolean,
      required: true,
      default: false,
    },
  },
  data() {
    return {
      pokemon1: null,
      pokemon2: null,
      pokemon3: null,
      pk1: "xxxxxxxx",
      pk2: "xxxxxxxx",
      pk3: "xxxxxxxx",
      img1: "",
      img2: "",
      img3: "",
      puntaje: 0,
      intento: 0,
    };
  },
  methods: {
    async pokeAleatorio() {
      this.pokemon1 = await fachadaRetirarPokemon();
      this.pokemon2 = await fachadaRetirarPokemon();
      this.pokemon3 = await fachadaRetirarPokemon();
      this.pk1 = this.pokemon1.name;
      this.pk2 = this.pokemon2.name;
      this.pk3 = this.pokemon3.name;
      this.img1 = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/${this.pokemon1.id}.svg`;
      this.img2 = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/${this.pokemon2.id}.svg`;
      this.img3 = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/${this.pokemon3.id}.svg`;
      this.calculaPuntaje();
      this.intento += 1;
    },
    calculaPuntaje() {
      if (
        this.pokemon1.id === this.pokemon2.id &&
        this.pokemon1.id === this.pokemon3.id
      ) {
        this.puntaje += 5;
        this.enviarPuntuaje();
        return;
      }
      if (
        this.pokemon1.id === this.pokemon2.id ||
        this.pokemon1.id === this.pokemon3.id ||
        this.pokemon2.id === this.pokemon3.id
      ) {
        this.puntaje += 2;
        this.enviarPuntuaje();
        return;
      }
      this.enviarPuntuaje();

      if (this.puntaje >= 10) {
        this.pokemon1  = null;
        this.pokemon2  = null;
        this.pokemon3 = null;
        this.pk1 = 'xxxxxx';
        this.pk2 = 'xxxxxx';
        this.pk3 = 'xxxxxx';
        this.img1 = "";
        this.img2 = "";
        this.img3 = "";
        this.puntaje = 0;
        this.intento = 0;
        
      }
      if (this.intento >= 5) {
        this.pokemon1  = null;
        this.pokemon2  = null;
        this.pokemon3 = null;
        this.pk1 = 'xxxxxx';
        this.pk2 = 'xxxxxx';
        this.pk3 = 'xxxxxx';
        this.img1 = "";
        this.img2 = "";
        this.img3 = "";
        this.puntaje = 0;
        this.intento = 0;
      }
    },

    enviarPuntuaje() {
      this.datosPuntaje(this.puntaje, this.intento);
    },
  },
};
</script>

<style scoped>
.container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  align-items: center;
  justify-content: center;
  
}

.juego {
    display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
    border: 1px solid;
    width: 1000px;
}

.puntajes {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 120px;
}

.imagenes {
  display: grid;
  grid-template-columns: 250px 250px 250px;
  grid-template-rows: 250px auto;
  margin-top: 50px;
  gap: 50px;
}

button {
  margin-top: 60px;
  margin-bottom: 60px;
  font-size: 50px;
  border: 2px solid ;
  width: 250px;
}

img {
  max-width: 250px;
  max-height: 250px;
  object-fit: contain;
}
</style>