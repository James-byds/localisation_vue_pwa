<script setup>
import MapComponent from '@/components/MapComponent.vue'
import { ref } from 'vue'

let mapDisplay = ref(false)
let pseudo = ref('')

const displayMap = () => {
  mapDisplay = true
  //sends pseudo to mapcomponent
}
</script>
<template>
  <form action="" v-if="!mapDisplay">
    <input type="text" placeholder="Pseudo" v-model.lazy.trim="pseudo" required />
    <button @click.prevent="mapDisplay = true">Afficher la carte</button>
  </form>
  <MapComponent :pseudo="pseudo" v-else="mapDisplay" />
</template>
