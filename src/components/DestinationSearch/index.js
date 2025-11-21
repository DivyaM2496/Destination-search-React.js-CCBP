import {Component} from 'react'
import './index.css'
import DestinationItem from '../DestinationItem'

class DestinationSearch extends Component {
  state = {searchInput: ''}

  onChangeSearchInput=(event)=>{
    this.setState({searchInput:event.target.value})
  }

  render() {
    const {destinationsList} = this.props
    const{searchInput}=this.state
    const searchResults=destinationsList.filter((destination)=>destination.name.toLowerCase().includes(searchInput))
    return (
      <div className="container">
        <h1 className="heading">Destination Search</h1>
        <div className="input-container">
          <input type="search" placeholder="search" className="input" onChange={this.onChangeSearchInput} value={searchInput} />
          <img
            src="https://assets.ccbp.in/frontend/react-js/destinations-search-icon-img.png "
            className="search-icon"
            alt="search icon"
          />
        </div>
        <ul className="destinations-list">
          {searchResults.map(destination => (
            <DestinationItem details={destination} key={destination.id} />
          ))}
        </ul>
      </div>
    )
  }
}
export default DestinationSearch
