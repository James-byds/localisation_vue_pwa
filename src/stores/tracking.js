import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

const urlAPI = 'https://ingrwf12.cepegra-frontend.xyz/cockpit2/api/content/'
const token = null //will be setup if needed

export const useTrackingStore = defineStore('tracking', {
  state: () => ({
    localisations: [],
    currentUser: null,
  }),
  getters: {
    allLocalisations: (state) => state.localisations,
  },
  actions: {
    //get actions
    async getLocalisations() {
      const response = await fetch(urlAPI + 'items/users', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          //Authorization: 'Bearer ' + token,
        },
      })
        .then((response) => response.json())
        .then((data) => {
          //if fetched, store data in store
          this.localisations = data
          console.log('localisations', this.localisations)
        })
        .catch((error) => console.error(error))
    },
    async getOneUser(id) {
      const response = await fetch(urlAPI + 'item/users/' + id, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + token,
        },
      })
      const data = await response.json()
      return data
    },

    //set actions
    async setLocalisation(data) {
      const response = await fetch(urlAPI + 'item/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          //Authorization: 'Bearer ' + token,
        },
        body: JSON.stringify(data),
      })
        .then((response) => response.json())
        .then((data) => {
          console.log("updated user", data)
          //pour le premier coup, on met l'id dans le store
          this.currentUser = data._id
          console.log('current user', this.currentUser)
        })
        .catch((error) => console.error(error))
      return data
    },
    async updateLocalisation(id, pseudo, lat, long) {
      let data = {
        data: {
          pseudo,
          lat,
          long,
          _id: id,
        },
      }
      const response = await fetch(urlAPI + 'item/users/' + id, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + token,
        },
        body: JSON.stringify(data),
      })
        .then((response) => response.json())
        .then((data) => console.log(data))
        .catch((error) => console.error(error))
    },
  },
})
