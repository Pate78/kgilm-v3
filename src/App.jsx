// debugger komentoa voi käyttää selaimen dev toolsissa, jolloin koodi pysähtyy siihen kohtaan ja voi tutkia muuttujien arvoja

import { useState, useEffect } from 'react'
import Team from './components/Team'
import Teams from './components/Teams'
import axios from 'axios'
import Sportsclubs from './components/Sportsclubs'
import Footer from './components/Footer'
import SigninForm from './components/Signinform'
import Notification from './components/Notification'

// const Team = ({ players }) => {
//   //const { players } = props // Destrukturointi
//   console.log(players)
//   return (
//     <div>
//       <p>Hello</p>
//       <ul> 
//         {players.map((player) => ( 
//           <Player key={player.id} player={player} />
//         ))}
//       </ul>
//     </div>
//   )
// }

// const Player = ({ player }) => {
//   return (
//     <div key={player.id}>
//       <p>{player.name} {player.age}</p>
//     </div>
//   )
// }


// Uudelleen käytettävä komponentti, joka saa propsina onClick-funktion ja tekstin
const Button = ({ onClick, text }) => <button onClick={onClick}>{text}</button>
  // return (
  //   <button onClick={props.onClick}>
  //     {props.text}
  //   </button>
  // )
// }

const App = () => {
  // Käytetään joskus tulevaisuudessa jos tulee useampia joukkueita.
  //const [sportsclubs, setSportsclubs] = useState([])
  const [players, setPlayers] = useState([])
  const [newPlayer, setNewPlayer] = useState()
  const [showSigninForm, setShowSigninForm] = useState(false)
  const [notificationMessage, setNotificationMessage] = useState(null)
  const [notificationType, setNotificationType] = useState(null) // 'error' or 'success'
  //Näytettävien elementtien filtteröinti
  // const [showAll, setShowAll] = useState(true) 
  useEffect(() => {
    console.log('effect')
    axios
      .get('http://localhost:3001/api/tiimi')
      .then(response => {
        console.log('promise fulfilled')
        setPlayers(response.data)
      })
  }, [])
  console.log('render', players.length, 'players', players)
  
  // const handleAddplayer = () => {
  //   console.log('clicked')
  //   setPlayers(players.concat({"id": 4, "name": "Pekka Pelaaja", "age": 20}))
  // }
  const addPlayer = (event) => {
    event.preventDefault()
    console.log("newPlayer", newPlayer)
    const playerObject = {
      id: players.length + 1,
      name: newPlayer.name,
      age: newPlayer.age
    }
    axios
      .post('http://localhost:3001/api/tiimi', playerObject)
      .then(response => {
      console.log(response)
    })
    setNewPlayer('')
  }
  const handlePlayerNameChange = (event) => {
    console.log("event.target.value", event.target.value)
    setNewPlayer({ ...newPlayer, name: event.target.value })
  }

  const handlePlayerAgeChange = (event) => {
    console.log("event.target.value", event.target.value)
    setNewPlayer({ ...newPlayer, age: event.target.value })
  }

  const toggleSigninForm = () => {
    setShowSigninForm(!showSigninForm)
  }

  return (
    <div>
      <h1>Greetings</h1>
      <Notification message={notificationMessage} type={notificationType} />
      <Button onClick={toggleSigninForm} text={showSigninForm ? 'Hide Signin Form' : 'Show Signin Form'} />
      {showSigninForm && (
        <SigninForm
          players={players}
          setPlayers={setPlayers}
          notificationMessage={notificationMessage}
          setNotificationMessage={setNotificationMessage}
          notificationType={notificationType}
          setNotificationType={setNotificationType} />
      )}
      <Team players={players} />
        {/* <form onSubmit={addPlayer}>
          <input type="text" name="name" placeholder="Name" onChange={handlePlayerNameChange} />
          <input type="text" name="age" placeholder="Age" onChange={handlePlayerAgeChange} />
          <button type="submit">Add player</button>
        </form> */}
        <Footer />
    </div>
  )
}

export default App