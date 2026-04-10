import Player from "./Player"; 
import { useState, useEffect } from 'react'
import axios from 'axios'
import teamService from '../services/team'
import Notification from './Notification'

const Team = ({ players }) => {
  //const { players } = props // Destrukturointi
  const [teamPlayers, setTeamPlayers] = useState(players)
  const [newPlayer, setNewPlayer] = useState({})
  const [notificationMessage, setNotificationMessage] = useState(null)
  const [notificationType, setNotificationType] = useState(null) // 'error' or 'success'
  // console.log(`komponentti Team, team ${team.name}`)
  // console.log(`komponentti Team, players ${players}, sportsclubId ${sportsclubId}`)

  useEffect(() => {
    teamService
      .getAll()
      .then(initialPlayers => {
        setTeamPlayers(initialPlayers)
      })
      .catch(error => {
        console.error("Error fetching players:", error)
          setNotificationMessage(`Players not listed, server error: ${error.message}`)
          setNotificationType('error')
        setTimeout(() => {
          setNotificationMessage(null)
          setNotificationType(null)
        }, 5000)
      })
    // axios
    //   .get(`http://localhost:3001/players?teamId=${team.id}`)
    //   .then(response => {
    //     setPlayers(response.data)
    //   })
    //   .catch(error => {
    //     console.error("Error fetching players:", error)
    //   })
  }, [players]) // Refetch players when the players prop changes

  // team.players.map((player) => console.log(`komponentti Teams, player ${player.name}`))
  const addPlayer = (event) => {
    event.preventDefault()
    console.log("newPlayer", newPlayer)
    const playerObject = {
      name: newPlayer.name,
      age: parseInt(newPlayer.age),
      // Toteutetaan tulevaisuudessa, kun on useampia joukkueita
      //teamId: team.id,
      //sportsclubId: sportsclubId  // Using the sportsclubId passed as a prop
    }
    teamService
      .create(playerObject)
      .then(returnedPlayer => {
        setNotificationMessage(
          `Lisätty pelaaja ${returnedPlayer.name}`
        )
        setNotificationType('success')
        setPlayers(players.concat(returnedPlayer)) // Optimistic update

        setTimeout(() => {
          setNotificationMessage(null)
          setNotificationType(null)
        }, 5000)
      })
      .catch(error => {
        console.error("Error adding player:", error)
        setNotificationMessage(
          `Error saving new player, server error: ${error.message}`
        )
        setNotificationType('error')
        setTimeout(() => {
          setNotificationMessage(null)
          setNotificationType(null)
        }, 5000)
      })
    // axios
    //   .post(`http://localhost:3001/players`, playerObject)
    //   .then(response => {
    //     console.log(response)
    //     setPlayers(players.concat(response.data)) // Optimistic update
    //     setNewPlayer({})
        //// Refetch players after adding
        //// axios
        ////   .get(`http://localhost:3001/players?teamId=${team.id}`)
       // //   .then(response => {
       // //     console.log("Updated players list:", response.data)
        ////     setPlayers(response.data)
        ////   })
      // })
      // .catch(error => {
      //   console.error("Error adding player:", error)
      // })

  }
  const handlePlayerNameChange = (event) => {
    console.log("event.target.value", event.target.value)
    setNewPlayer({ ...newPlayer, name: event.target.value })
  }

  const handlePlayerAgeChange = (event) => {
    console.log("event.target.value", event.target.value)
    setNewPlayer({ ...newPlayer, age: event.target.value })
  }

  return (
    // <> </>
    <div>
      <b>Pelaajat</b>
      <div><Notification notificationMessage={notificationMessage} notificationType={notificationType} /></div>
      <div>Pelaajat:
        <table className='playerTable'><thead><tr><td>Nimi</td><td>Ikä</td></tr></thead>
          <tbody>
            {players.map((player) => ( 
              <Player key={player.id} player={player} />
            ))}
          </tbody>
        </table>
        <div>Add player
          <form onSubmit={addPlayer}>
            <input type="text" name="name" placeholder="Name" onChange={handlePlayerNameChange} />
            <input type="text" name="age" placeholder="Age" onChange={handlePlayerAgeChange} />
            <button type="submit">Add</button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Team