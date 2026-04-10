import Team from "./Team"

const Teams = ({ teams, sportsclubId }) => {
  console.log(`komponentti Teams, teams ${teams}`)
//   teams.map((team) => console.log(`komponentti Teams, team ${team.name}`))
//   console.log(`komponentti Teams, teams[0].name ${teams}`)
//   console.log('In Teamsrender', teams.length, 'teams', teams)

  return (
    // <></>
    <div>
        <h2>Teams</h2>
        {teams.map((team) => (
            <Team key={team.id} team={team} sportsclubId={sportsclubId} />
        ))}
    </div>
  )
}

export default Teams