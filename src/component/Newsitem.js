import React, { Component } from "react";
import { Link } from "react-router-dom";

export class Newsitem extends Component {
  render() {
    let { title, desc, url, newsurl,author,date, source} = this.props;

    return (
      <div className="container-fluide mx-5 ">
        <div className="row">

        <div className="col-md-4 mt-5 fs-4">
          
              <div className="card" style={{ width: "18rem" }}>
              <span className="position-absolute top-0 end-0 badge rounded-pill bg-danger m-2 mt-0 me-0"
                  style={{ zIndex: "1" }}>{source}</span>
              <img src={!url?"https://assets.bwbx.io/images/users/iqjWHBFdfxIU/itTiRjMaHI4Q/v1/1200x800.jpg" :url} 
              class="card-img-top" alt=".." />
              <div className="card-body">
                <h5 className="card-title">{title}...</h5>
                <p className="card-text">{desc}...</p>
                <p className="card-text">By....{author}</p>
                <p className="card-text">{new Date(date).toGMTString()}</p>
                <div className="card-footer">
                  <Link to={newsurl} class="btn btn-dark">
                    Read more
                  </Link>
                </div>
              </div>
            </div>
          </div>
      </div>
    </div>
    );
  }
}
export default Newsitem;
