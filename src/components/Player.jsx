const Player = ({ player }) => {
  // console.log(`komponentti Player, player ${player.name}`)
  
  return (
    <tr className='playerRow' key={player.id}>
      <td>
        {player.firstName} {player.surName}
      </td>
      <td>
        {player.playerNumber}
      </td>
      <td>
        {player.age}
      </td>
      <td>
        {player.shirtSize}
      </td>
      <td>
        {player.shortSize}
      </td>
      <td>
        {player.sockSize}
      </td>
      <td>
        {player.playerPermitToSaveData ? 'Kyllä' : 'Ei'}
      </td>
      <td>
        {player.photoPermission ? 'Kyllä' : 'Ei'}
      </td>
      <td>
        {player.guardianPlayerPermitToSaveData ? 'Kyllä' : 'Ei'}
      </td>
    </tr>
  )
}

export default Player