<template>
  <CasinoView/>
</template>

<script>
import HelloWorld from './components/HelloWorld.vue'
import CasinoView from './views/CasinoView.vue';
export default {
  name: 'App',
  components: {
    HelloWorld, CasinoView
  }
}
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
</style>
