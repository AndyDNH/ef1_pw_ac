<template>
  <VentanaCasino :datosPuntaje="evaluaPuntaje" :acabaJuego="termin"/>

  <div v-if="pierde" class="mensajes_pierde">
    <h1> Has utilizado tus 5 intentos </h1>
    <h1> El juego ha termindo, intentalo nuevamente </h1>
    <button @click="nuevoJuego()">Nuevo Juego</button>
  </div>

  <div v-if="gana" class="mensajes_gana">
    <h1> Puntaje: {{ puntos }} </h1>
    <h1> Felicitaciones has ganado un premio de $10.000,00 </h1>
    <button @click="nuevoJuego()">Nuevo Juego</button>
  </div>


  <div>

  </div>
</template>

<script>
import VentanaCasino from '@/components/VentanaCasino.vue';
export default {
    components:{
        VentanaCasino
    },
    data(){
        return{
            gana:false,
            pierde:false,
            termina: false,
            puntos:0,
            termin:false,
        }
    },
    methods:{
        evaluaPuntaje(puntaje, intentos){
            this.puntos = puntaje
            if (puntaje >= 10) {
                console.log(puntaje);
                this.gana = true;
                this.termin = true;
                return;
            }
            if (intentos >= 5) {
                this.pierde = true;
                this.termin = true;
                return;
            }
        },
        nuevoJuego(){
            this.pierde = false;
            this.gana = false;
            this.termin = false;
        }
        
    }
}
</script>

<style>

</style>