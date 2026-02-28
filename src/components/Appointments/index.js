import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import {format} from 'date-fns'

import AppointmentItem from '../AppointmentItem'

import './index.css'

class Appointments extends Component {
  state = {
    titleInput: '',
    dateInput: '',
    appointmentsList: [],
    isFilterActive: false,
  }

  onChangeTitle = event => {
    this.setState({titleInput: event.target.value})
  }

  onChangeDate = event => {
    this.setState({dateInput: event.target.value})
  }

  addAppointment = event => {
    event.preventDefault()
    const {titleInput, dateInput} = this.state

    if (titleInput !== '' && dateInput !== '') {
      const formattedDate = format(new Date(dateInput), 'dd MMMM yyyy, EEEE')

      const newAppointment = {
        id: uuidv4(),
        title: titleInput,
        date: formattedDate,
        isStarred: false,
      }

      this.setState(prevState => ({
        appointmentsList: [...prevState.appointmentsList, newAppointment],
        titleInput: '',
        dateInput: '',
      }))
    }
  }

  toggleStar = id => {
    this.setState(prevState => ({
      appointmentsList: prevState.appointmentsList.map(each => {
        if (each.id === id) {
          return {...each, isStarred: !each.isStarred}
        }
        return each
      }),
    }))
  }

  toggleFilter = () => {
    this.setState(prevState => ({isFilterActive: !prevState.isFilterActive}))
  }

  getFilteredAppointments = () => {
    const {appointmentsList, isFilterActive} = this.state
    if (isFilterActive) {
      return appointmentsList.filter(each => each.isStarred)
    }
    return appointmentsList
  }

  render() {
    const {titleInput, dateInput, isFilterActive} = this.state
    const filteredAppointments = this.getFilteredAppointments()

    const filterClassName = isFilterActive
      ? 'filter-button active'
      : 'filter-button'

    return (
      <div className="app-container">
        <div className="appointments-container">
          <div className="top-section">
            <form className="form" onSubmit={this.addAppointment}>
              <h1 className="main-heading">Add Appointment</h1>

              <label className="label" htmlFor="title">
                TITLE
              </label>
              <input
                id="title"
                type="text"
                value={titleInput}
                onChange={this.onChangeTitle}
                placeholder="Title"
                className="input"
              />

              <label className="label" htmlFor="date">
                DATE
              </label>
              <input
                id="date"
                type="date"
                value={dateInput}
                onChange={this.onChangeDate}
                className="input"
              />

              <button type="submit" className="add-button">
                Add
              </button>
            </form>

            <img
              src="https://assets.ccbp.in/frontend/react-js/appointments-app/appointments-img.png"
              alt="appointments"
              className="appointments-image"
            />
          </div>

          <hr className="separator" />

          <div className="appointments-header">
            <h1 className="appointments-heading">Appointments</h1>
            <button
              type="button"
              className={filterClassName}
              onClick={this.toggleFilter}
            >
              Starred
            </button>
          </div>

          <ul className="appointments-list">
            {filteredAppointments.map(each => (
              <AppointmentItem
                key={each.id}
                appointmentDetails={each}
                toggleStar={this.toggleStar}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}
export default Appointments
