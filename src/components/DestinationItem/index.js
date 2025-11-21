import {Component} from 'react'
import './index.css'

class DestinationItem extends Component {
  render() {
    const {details} = this.props
    const {name, imgUrl} = details
    return (
      <li className="card">
        <img src={imgUrl} alt={name} className="city" />
        <div className="city-text">
          <p className="city-name">{name}</p>
        </div>
      </li>
    )
  }
}
export default DestinationItem
