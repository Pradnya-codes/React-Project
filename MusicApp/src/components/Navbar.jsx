import React from 'react'
import { Link } from 'react-router-dom'
import Home from './Home'

function Navbar() {
  return (
    <ul className="nav">
  <li className="nav-item">
    <Link className="nav-link active"  to="/">Home</Link>
  </li>
  <li className="nav-item">
    <Link className="nav-link" to="/fav">Fav</Link>
  </li>
  <li className="nav-item">
    <Link className="nav-link" to="/library">Library</Link>
  </li>
  
</ul>
  )
}

export default Navbar