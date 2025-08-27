<script setup>
import { computed, onMounted } from 'vue'
import L from 'leaflet'
import { useTrackingStore } from '@/stores/tracking'

const trackingStore = useTrackingStore()

onMounted(() => {
  // Create the map
  const map = L.map('map').setView([50.45, 4.47], 13) // Create a map instance and set the initial view
  //setView([latitude, longitude], zoomLevel (0-18))
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    //ajoute un fond de carte de OpenStreetMap
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  }).addTo(map)

  //fetch api data
  trackingStore
    .getLocalisations()
    //add markers
    .then(() => {
      trackingStore.allLocalisations.forEach((marker) => {
        console.log('ajout element', marker)
        console.log('marker isolé', marker)
        console.log('le pseudo est', marker.pseudo)
        L.marker([marker.lat, marker.long, marker.pseudo])
          .addTo(map)
          .bindPopup('Le pseudo est ' + marker.pseudo)
          .openPopup()
      })
    })
    .catch((error) => {
      console.log(error)
    })

  //function tp get current position
  const getPosition = () => {
    console.log('getPosition')
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          console.log('current position', position)
          const { latitude, longitude } = position.coords
          console.log('latitude', latitude)
          console.log('longitude', longitude)
          L.marker([latitude, longitude])
            .addTo(map)
            .bindPopup('A pretty CSS3 popup.<br> Easily customizable.')
            .openPopup()
        },
        (error) => {
          console.log(error)
        },
        {
          enableHighAccuracy: true, //default false
          timeout: 5000, //wait 5 seconds before timing out
        },
      )
    } else {
      console.log('Geolocation is not supported by this browser.')
    }
  }

  getPosition()
})

/*for (const marker of markers) {
  L.marker([marker.lat, marker.lng])
    .addTo(map)
    .bindPopup('A pretty CSS3 popup.<br> Easily customizable.')
    .openPopup()
}*/
</script>

<template>
  <div id="map"></div>
</template>

<style scoped>
#map {
  width: 100%;
  height: 400px;
}
</style>
