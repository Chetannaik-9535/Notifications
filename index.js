const Notification = props => {
  //  Write your code here.
  const {className, messageText, src} = props

  return (
    <div>
      <div className={className}>
        <img src={src} />
        <p>{messageText}</p>
      </div>
    </div>
  )
}

const element = (
  //  Write your code here.
  <div className='Notifications-bg-container'>
    <h1>Notifications</h1>
    <div className='Notifications-card-container'>
      <div className='inside-container'>
        <Notification
          className='information'
          src='https://assets.ccbp.in/frontend/react-js/primary-icon-img.png'
          messageText='information message'
        />

        <Notification
          className='success'
          src='https://assets.ccbp.in/frontend/react-js/success-icon-img.png'
          messageText='success message'
        />

        <Notification
          className='warning'
          src='https://assets.ccbp.in/frontend/react-js/warning-icon-img.png'
          messageText='warning message'
        />

        <Notification
          className='error'
          src='https://assets.ccbp.in/frontend/react-js/danger-icon-img.png'
          messageText='error message'
        />
      </div>
    </div>
  </div>
)

ReactDOM.render(element, document.getElementById('root'))


/*
  git config --global user.email naikc8468@gmail.com
    git config --global user.name Chetannaik-9535
     git remote add origin https://github.com/Chetannaik-9535/Notifications.git
*/