<script setup>
import { computed, onMounted } from 'vue'
import L from 'leaflet'
import { useTrackingStore } from '@/stores/tracking'

const trackingStore = useTrackingStore()
//global inits
let map = null
//props
const props = defineProps({
  pseudo: String,
})
console.log('pseudo', props.pseudo)

onMounted(() => {
  // Create the map
  map = L.map('map').setView([50.45, 4.47], 13) // Create a map instance and set the initial view
  //setView([latitude, longitude], zoomLevel (0-18))
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    //ajoute un fond de carte de OpenStreetMap
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  }).addTo(map)

  //fetch api data
  displayLocalisations()

  //call the function every 5 seconds
  if ('geolocation' in navigator) {
    //getPosition()
    displayLocalisations()
  } else {
    console.log('Geolocation is not supported by this browser.')
  }
}) //end onMounted

//functions
const displayLocalisations = () => {
  console.log('refreshing........')
  //resets markers on map
  map.eachLayer((layer) => {
    if (layer instanceof L.Marker) {
      map.removeLayer(layer)
    }
  })
  //fetch
  trackingStore
    .getLocalisations()
    //add markers
    .then(() => {
      trackingStore.allLocalisations.forEach((marker) => {
        console.log('ajout marker', marker)
        L.marker([marker.lat, marker.long, marker.pseudo])
          .addTo(map)
          .bindPopup('Le pseudo est ' + marker.pseudo)
          .openPopup()
      })
    })
    .catch((error) => {
      console.log(error)
    })
}
//function to get current position
const getPosition = () => {
  console.log('getPosition')
  if ('geolocation' in navigator) {
    //sets new marker
    navigator.geolocation.getCurrentPosition(
      (position) => {
        console.log('current position', position)
        const { latitude, longitude } = position.coords
        const data = {
          data: {
            pseudo: props.pseudo,
            lat: latitude,
            long: longitude,
          },
        }
        if (trackingStore.currentUser) {
          data.data._id = trackingStore.currentUser
        }
        //sends data to api
        trackingStore.setLocalisation(data)
        //display
        displayLocalisations()
      },
      (error) => {
        console.log(error)
      },
      {
        enableHighAccuracy: true, //default false
      },
    )
  } else {
    console.log('Geolocation is not supported by this browser.')
  }
}
</script>

<template>
  <span class="pseudo">Pseudo: {{ pseudo }}</span>
  <div id="map" class="map"></div>
  <section class="controls">
    <button class="button is-primary" @click="getPosition">Get position</button>
    <button class="button is-primary" @click="displayLocalisations">Refresh map</button>
  </section>
</template>

<style scoped>
.map {
  width: 100%;
  height: 800px;
  max-height: 95vh;
}

.controls {
  position: absolute;
  display: flex;
  justify-content: space-between;
  width: 100%;
  bottom: 40px;
  z-index: 1000;
}
</style>
