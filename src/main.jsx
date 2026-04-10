import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
// axios
//     .get('http://localhost:3001/teams')
//     .then(response => {
//         console.log('response', response.data)
//     })
//     .catch(error => {
//         console.log('error', error)
//     })



const team = {
"name":"Kuukka Gunners",
"players":[ 
    { "id": 1, "name": "John", "age": 25},
    { "id": 2, "name": "Jane", "age": 30},
    { "id": 3, "name": "Doe", "age": 35}
]}

// axios.get('http://localhost:3001/teams/').then(response => {
//   const teams = response.data
//   ReactDOM.createRoot(document.getElementById('root')).render(<App teams={teams} />)
// })

ReactDOM.createRoot(document.getElementById('root')).render(<App />)