import React, { Component } from "react";
import Newsitem from "./Newsitem";
import Spinner from "./Spinner";
import PropTypes from "prop-types";

export default class News extends Component {
   
    static defaultProps={
      country:'in',
      pageSize:6,
      category:'general',
    }
    static propTypes={
      country:PropTypes.string,
      pageSize:PropTypes.number,
      category:PropTypes.string,
    }
    
  constructor() {
    super();

    this.state = {
      articles: [],
      page: 1,
      totalResults: 0,
      loading: false,
       source: {
   id: "...",
   name: "BBC News"
}
    };
  }
  async componentDidMount(props) {
    this.setState({loading: true});
    

    let url = `https://newsapi.org/v2/top-headlines?country=us&category=${this.props.category}&apiKey=88a58fc2ab07480cacae5ae1f0d1208b&page=1&pageSize=${this.props.pageSize}`;

    let data = await fetch(url);
    let parseData = await data.json();

    this.setState({
      articles: parseData.articles,
      totalResults: parseData.totalResults,
      loading: false,
    });
  }

  update=async(page)=>{
    if (
    this.state.page <1 ||
    Math.ceil(this.state.totalResults / this.props.pageSize)
  ) {
    return;
  }
  this.setState({ loading: true });

  let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&apiKey=88a58fc2ab07480cacae5ae1f0d1208b&page=${this.state.page}&category=${this.props.category}&pageSize=${this.props.pageSize}`;

  let data = await fetch(url);
  let parseData = await data.json();

  this.setState({
    page: this.state.page,
    articles: parseData.articles,
    loading: false,
  });
};
  




//   handleNext = async () => {
//   if (
//     this.state.page + 1 >
//     Math.ceil(this.state.totalResults / this.props.pageSize)
//   ) {
//     return;
//   }
//   this.setState({ loading: true });

//   let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&apiKey=88a58fc2ab07480cacae5ae1f0d1208b&page=${this.state.page}&category=${this.props.category}&pageSize=${this.props.pageSize}`;

//   let data = await fetch(url);
//   let parseData = await data.json();

//   this.setState({
//     page: this.state.page + 1,
//     articles: parseData.articles,
//     loading: false,
//   });
// };


  // handlePrev = async () => {
  //   if (this.state.page <= 1) {
  //     return;
  //   }
  //   this.setState({ loading: true });
  //    const { category, pageSize } = this.props;

  //   let url = `https://newsapi.org/v2/top-headlines?country=us&category=sports&apiKey=88a58fc2ab07480cacae5ae1f0d1208b&page=${this.state.page - 1}&category=${category}&pageSize=${pageSize}`;

  //   let data = await fetch(url);
  //   let parseData = await data.json();

  //   this.setState({
  //     page: this.state.page - 1,
  //     articles: parseData.articles,
  //     loading: false,
  //   });
  // };
  

  render() {
    return (
      <div className="container mt-5">

        <h3 className="text-center fw-bold mb-4 p-3"
          style={{
            backgroundColor: "white",
            borderRadius: "10px",
            color: "#352828",
          }}
        >
         This is Advance dynamic component function
        </h3>
        {this.state.loading && <Spinner />}

        <div className="row">

          {!this.state.loading &&
            this.state.articles.map((element) => {
              return (
                <div className="col-md-4 mb-4" key={element.url}>
                  <Newsitem title={
                      element.title
                        ? element.title.slice(0, 45) + "..."
                        : ""
                    }
                    desc={
                      element.description
                        ? element.description.slice(0, 80) + "..."
                        : ""
                    }
                    url={element.urlToImage}
                    newsurl={element.url}

                   author={element.author}
                   date={element.publishedAt}
                    source={element.source.name}
                  />
                </div>
              
              );
            })}

        </div>

        <div className="d-flex justify-content-between my-4">

          <button className="btn btn-dark" disabled={this.state.page <= 1 || this.state.loading}
            onClick={() => this.update(this.state.page - 1)}
          >
            ← Previous
          </button>

          <button className="btn btn-dark" 
          disabled={this.state.page >= Math.ceil(this.state.totalResults / 6) ||
              this.state.loading
            }
             onClick={() => this.update(this.state.page + 1)}
          >
            Next →
          </button>
        </div>
      </div>
    );
  }
}