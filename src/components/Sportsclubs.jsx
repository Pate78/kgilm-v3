import Teams from "./Teams"

const Sportsclubs = ({ sportsclubs }) => {

    return (
        <div>{sportsclubs.map((sportsclub) => (
            <Teams key={sportsclub.id} teams={sportsclub.teams} sportsclubId={sportsclub.id} />
        ))}
        </div>
    )
}

export default Sportsclubs