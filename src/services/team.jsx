import axios from 'axios'
const baseUrl = 'http://localhost:3001/api/tiimi'

const getAll = () => {
  const request = axios.get(baseUrl)
  return request.then(response => response.data)
}

const create = newObject => {
  const request = axios.post(baseUrl, newObject)
  return request.then(response => response.data)
}

// Tee tämä. Vaatii formin jonka kenttiin laitetaan valmiiks pelaajan
// muokkausta varten
const update = (id, newObject) => {
  const request = axios.put(`${baseUrl}/${id}`, newObject)
  return request.then(response => response.data)
}

export default { getAll, create, update }