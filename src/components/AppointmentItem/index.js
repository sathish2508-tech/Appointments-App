// Write your code here
import './index.css'

const AppointmentItem = props => {
  const {appointmentDetails, toggleStar} = props
  const {id, title, date, isStarred} = appointmentDetails

  const imgUrl = isStarred
    ? 'https://assets.ccbp.in/frontend/react-js/appointments-app/filled-star-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/appointments-app/star-img.png'

  const ontoggleStar = () => {
    toggleStar(id)
  }

  return (
    <li className="appointment-list">
      <div className="list-container">
        <p className="title-itm">{title}</p>
        <button
          type="button"
          data-testid="star"
          onClick={ontoggleStar}
          className="star-btn"
        >
          <img src={imgUrl} alt="star" className="star-img" />
        </button>
      </div>
      <p className="content">Date: {date}</p>
    </li>
  )
}
export default AppointmentItem
