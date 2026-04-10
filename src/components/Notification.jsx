const Notification = ({ notificationMessage, notificationType }) => {
  if (notificationMessage === null) {
    console.log("Notification component, message is null, returning null")
    return null
  }

  if (notificationType === 'success') {
    return (
      <div className="success">
        {notificationMessage}
      </div>
    )
  }

  if (notificationType === 'error') {
    return (
      <div className="error">
        {notificationMessage}
      </div>
    )
  }
}
export default Notification