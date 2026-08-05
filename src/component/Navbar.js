import React, { Component } from 'react'
import {Link} from 'react-router-dom';

export class Navbar extends Component {
  render() {
    return (
      <>
    <nav className="navbar navbar-expand-lg navbar" style={{backgroundColor:"black" , height:"80px"}}>
  <div className="container-fluid mx-5">
    <Link className="navbar-brand" to="/" style={{color:"white"}}>Navbar </Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarText" aria-controls="navbarText" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarText">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <Link className="nav-link active" aria-current="page" to="/business" style={{color:"white"}}>Bussiness</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/entertainment" style={{color:"white"}}>Entertainment</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/health" style={{color:"white"}}>Health</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/science" style={{color:"white"}}>Science</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/sports" style={{color:"white"}}>Sports</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/technology" style={{color:"white"}}>Technology</Link>
        </li>
       
      </ul>
    </div>
  </div>
</nav>
    
      </>
    )
}
}

export default Navbar
