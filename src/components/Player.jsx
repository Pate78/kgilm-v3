const Player = ({ player }) => {
  // console.log(`komponentti Player, player ${player.name}`)
  
  return (
    <tr className='playerRow' key={player.id}>
      <td>
        {player.name}
      </td>
      <td >
        {player.age}
      </td> 
    </tr>
  )
}

export default Player