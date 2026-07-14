import Player from "./Player"; 
import { useState, useEffect } from 'react'
import axios from 'axios'
import teamService from '../services/team'
import Notification from './Notification'

const Team = ({ players, setNotificationMessage, setNotificationType }) => {
  //const { players } = props // Destrukturointi
  const [teamPlayers, setTeamPlayers] = useState(players)
  const [newPlayer, setNewPlayer] = useState({})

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




  return (
    // <> </>
    <div>
      <b>Pelaajat</b>
      <div>Pelaajat:
        <table className='playerTable'><thead><tr><td>Nimi</td><td>Pelinumero</td><td>Ikä</td><td>Paidan koko</td><td>Shortsien koko</td><td>Sukan koko</td><td>Sallittu tallentaa tiedot</td><td>Kuvauslupa</td><td>Huoltaja sallii tietojen tallennuksen</td></tr></thead>
          <tbody>
            {players.map((player) => ( 
              <Player key={player.id} player={player} />
            ))}
          </tbody>
        </table>

      </div>
    </div>
  )
}

export default Team