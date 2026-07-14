import { useState } from 'react'
import teamService from '../services/team'
import Notification from './Notification'


const SigninForm = ({ players, setPlayers, notificationMessage, setNotificationMessage, notificationType, setNotificationType }) => {
    const [newPlayer, setNewPlayer] = useState({})
    const sockSizeOptions = Array.from({ length: 18 }, (_, i) => i + 27)
    const playerNumberOptions = Array.from({ length: 99 }, (_, i) => i + 1)
    const playerJerseySizeOptions = ['120', '130', '140', '150', '160', 'S', 'M', 'L']

    const addPlayer = (event) => {
        event.preventDefault()
        console.log("newPlayer", newPlayer)
        const playerObject = {
            firstName: newPlayer.firstName,
            surName: newPlayer.surName,
            age: parseInt(newPlayer.age),
            gender: newPlayer.gender,
            playerNumber: parseInt(newPlayer.playerNumber),
            shirtSize: newPlayer.shirtSize,
            shortSize: newPlayer.shortSize,
            sockSize: newPlayer.sockSize,
            photoPermission: newPlayer.photoPermission,
            playerPermitToSaveData: newPlayer.playerPermitToSaveData,
            guardianName: newPlayer.guardianName,
            guardianPhoneNo: newPlayer.guardianPhoneNo,
            guardianEmail: newPlayer.guardianEmail,
            guardianPermitToSaveData: newPlayer.guardianPermitToSaveData,
            guardianPlayerPermitToSaveData: newPlayer.guardianPlayerPermitToSaveData,
        }
        console.log("playerObject", playerObject)
        teamService
            .create(playerObject)
            .then(returnedPlayer => {
                console.log("Setting up notification. Returned player from server:", returnedPlayer)
                setNotificationMessage(`Lisätty pelaaja ${returnedPlayer.firstName} ${returnedPlayer.surName}`)
                console.log("notificationMessage set to:", notificationMessage)
                setNotificationType('success')
                setPlayers(players.concat(returnedPlayer)) // Optimistic update

                setTimeout(() => {
                    setNotificationMessage(null)
                    setNotificationType(null)
                }, 5000)
        })
        .catch(error => {
            console.error("Error adding player:", error, "PlayerObject:", playerObject)
            setNotificationMessage(
            `Error saving new player, server error: ${error.message}`
            )
            setNotificationType('error')
            setTimeout(() => {
            setNotificationMessage(null)
            setNotificationType(null)
            }, 5000)
        })

        //
        //vanha tapa lisätä pelaaja
        //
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

    // Pelaajan tiedot
    const handlePlayerFirstNameChange = (event) => {
        console.log("event.target.value", event.target.value)
        setNewPlayer({ ...newPlayer, firstName: event.target.value })
    }
    const handlePlayerSurNameChange = (event) => {
        console.log("event.target.value", event.target.value)
        setNewPlayer({ ...newPlayer, surName: event.target.value })
    }
    const handlePlayerAgeChange = (event) => {
        console.log("event.target.value", event.target.value)
        setNewPlayer({ ...newPlayer, age: event.target.value })
    }
    const handleShirtSizeChange = (event) => {
        console.log("event.target.value", event.target.value)
        setNewPlayer({ ...newPlayer, shirtSize: event.target.value })
    }
    const handleShortSizeChange = (event) => {
        console.log("event.target.value", event.target.value)
        setNewPlayer({ ...newPlayer, shortSize: event.target.value })
    }
    const handleSockSizeChange = (event) => {
        console.log("event.target.value", event.target.value)
        setNewPlayer({ ...newPlayer, sockSize: event.target.value })
    }
    const handlePlayerPermitToSaveDataChange = (event) => {
        console.log("event.target.checked", event.target.checked)
        setNewPlayer({ ...newPlayer, playerPermitToSaveData: event.target.checked })
    }
    const handlePhotoPermissionChange = (event) => {
        console.log("event.target.value", event.target.value)
        setNewPlayer({ ...newPlayer, photoPermission: event.target.value })
    }
    const handlePlayerNumberChange = (event) => {
        console.log("event.target.value", event.target.value)
        setNewPlayer({ ...newPlayer, playerNumber: event.target.value })
    }
    const handleGenderChange = (event) => {
        console.log("event.target.value", event.target.value)
        setNewPlayer({ ...newPlayer, gender: event.target.value })
    }

    // Huoltajan tiedot
    const handleGuardianNameChange = (event) => {
        console.log("event.target.value", event.target.value)
        setNewPlayer({ ...newPlayer, guardianName: event.target.value })
    }
    const handleGuardianPhoneNoChange = (event) => {
        console.log("event.target.value", event.target.value)
        setNewPlayer({ ...newPlayer, guardianPhoneNo: event.target.value })
    }
    const handleGuardianEmailChange = (event) => {
        console.log("event.target.value", event.target.value)
        setNewPlayer({ ...newPlayer, guardianEmail: event.target.value })
    }
    const handleGuardianPermitToSaveDataChange = (event) => {
        console.log("event.target.checked", event.target.checked)
        setNewPlayer({ ...newPlayer, guardianPermitToSaveData: event.target.checked })
    }
    const handleGuardianPlayerPermitToSaveDataChange = (event) => { 
        console.log("event.target.checked", event.target.checked)
        setNewPlayer({ ...newPlayer, guardianPlayerPermitToSaveData: event.target.checked })
    }


    return (
        <div>
            Sign in
            <Notification notificationMessage={notificationMessage} notificationType={notificationType} />
            <form onSubmit={addPlayer}>
                <p>
                    <b>Pelaajan tiedot:</b><br />
                    <label for="firstName">Etunimi</label> <input type="text" id="firstName" name="firstName" placeholder="Etunimi" onChange={handlePlayerFirstNameChange} /> <br />
                    <label for="surName">Sukunimi</label> <input type="text" id="surName" name="surName" placeholder="Sukunimi" onChange={handlePlayerSurNameChange} /><br />
                    <label for="age">Ikä</label> <input type="text" id="age" name="age" placeholder="Ikä" onChange={handlePlayerAgeChange} /><br />
                    <label for="gender">Sukupuoli</label>
                    <input type="radio" id="gender" name="gender" value="male" onChange={handleGenderChange} /> Poika
                    <input type="radio" id="gender" name="gender" value="female" onChange={handleGenderChange} /> Tyttö
                    <br />
                    <label for="shirtSize">Paidan koko</label>
                    <select id="shirtSize" name="shirtSize" onChange={handleShirtSizeChange}>
                        <option value="">Valitse</option>
                        {playerJerseySizeOptions.map(num => (
                            <option key={num} value={num}>{num}</option>
                        ))}
                    </select><br />
                    {/* <input type="text" id="shirtSize" name="shirtSize" placeholder="shirtSize" onChange={handleShirtSizeChange} /><br /> */}
                    
                    <label for="shortSize">Shortsien koko</label>
                    <select id="shortSize" name="shortSize" onChange={handleShortSizeChange}>
                        <option value="">Valitse</option>
                        {playerJerseySizeOptions.map(num => (
                            <option key={num} value={num}>{num}</option>
                        ))}
                    </select><br />
                    {/* <input type="text" id="shortSize" name="shortSize" placeholder="shortSize" onChange={handleShortSizeChange} /><br /> */}
                    
                    <label for="sockSize">Sukan koko</label>
                    <select id="sockSize" name="sockSize" onChange={handleSockSizeChange}>
                        <option value="">Valitse</option>
                        {sockSizeOptions.map(num => (
                            <option key={num} value={num}>{num}</option>
                        ))}
                    </select><br />
                    {/* <input type="text" id="sockSize" name="sockSize" placeholder="sockSize" onChange={handleSockSizeChange} /><br /> */}
                    <label for="playerNumber">Pelinumerotoive</label>
                    <select id="playerNumber" name="playerNumber" onChange={handlePlayerNumberChange}>
                        <option value="">Valitse</option>
                        {playerNumberOptions.map(num => (
                            <option key={num} value={num}>{num}</option>
                        ))}
                    </select><br />

                    {/* <input type="text" id="playerNumber" name="playerNumber" placeholder="playerNumber" onChange={handlePlayerNumberChange} /><br /> */}

                    <label for="photoPermission">Salli kuvien ottaminen</label>
                    <input type="radio" id="photoPermission" name="photoPermission" value="yes" onChange={handlePhotoPermissionChange} /> Kyllä
                    <input type="radio" id="photoPermissionNo" name="photoPermission" value="no" onChange={handlePhotoPermissionChange} /> Ei <br />
                    {/* <input type="text" id="photoPermission" name="photoPermission" placeholder="photoPermission" onChange={handlePhotoPermissionChange} /><br /> */}
                    <label for="playerPermitToSaveData">Salli tietojen tallennus: Kyllä</label>
                    <input type="checkbox" id="playerPermitToSaveData" name="playerPermitToSaveData" onChange={handlePlayerPermitToSaveDataChange} /><br />
                </p>
                <p>
                    <b>Huoltajan tiedot:</b><br />
                    <label for="guardianName">Nimi</label> <input type="text" id="guardianName" name="guardianName" placeholder="Huoltajan nimi" onChange={handleGuardianNameChange} /><br />
                    <label for="guardianPhoneNo">Puhelinnumero</label> <input type="text" id="guardianPhoneNo" name="guardianPhoneNo" placeholder="Huoltajan puhelinnumero" onChange={handleGuardianPhoneNoChange} /><br />
                    <label for="guardianEmail">Sähköpostiosoite</label> <input type="text" id="guardianEmail" name="guardianEmail" placeholder="Huoltajan sähköpostiosoite" onChange={handleGuardianEmailChange} /><br />
                    <label for="guardianPermitToSaveData">Salli omien tietojen tallennus: Kyllä</label>
                    <input type="checkbox" id="guardianPermitToSaveData" name="guardianPermitToSaveData" onChange={handleGuardianPermitToSaveDataChange} /><br />
                    <label for="guardianPlayerPermitToSaveData">Huoltajan lupa alaikäisen tietojen tallennukseen: Kyllä</label>
                    <input type="checkbox" id="guardianPlayerPermitToSaveData" name="guardianPlayerPermitToSaveData" onChange={handleGuardianPlayerPermitToSaveDataChange} /><br />
                </p>
                <button type="submit">Add</button>
            </form>
        </div>
    )
}

export default SigninForm