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
  <form
    action=""
    v-if="!mapDisplay"
    class="form has-text-centered mb-4 flex w-50"
    @submit.prevent="mapDisplay = true"
  >
    <input type="text" placeholder="Pseudo" v-model.lazy.trim="pseudo" required class="input" />
    <button class="button is-primary">Afficher la carte</button>
  </form>
  <MapComponent :pseudo="pseudo" v-else="mapDisplay" />
</template>
