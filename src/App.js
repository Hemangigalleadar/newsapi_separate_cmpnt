import React, { Component } from "react";
import Navbar from "./component/Navbar";
import News from "./component/News";
//import { Switch, Route } from "react-router-dom";
import { Routes, Route  } from "react-router-dom";

export class App extends Component {
  render() {
    return (
      <>
        
        {/* ......verswion@5.........
        <Switch>
          <Route exact path="/"><News key="general" country="in" category="general" pageSize={6} /></Route>
          <Route exact path="/health"><News key="health" country="in" category="health" pageSize={6} /></Route>
          <Route exact path="/business"><News key="business" country="in" category="business" pageSize={6} /></Route>
           <Route exact path="/sport"><News key="sport" country="in" category="sport" pageSize={6} /></Route>
            <Route exact path="/technology"><News key="technology" country="in" category="technology" pageSize={6} /></Route>
             <Route exact path="/entertainment"><News key="entertainment" country="in" category="entertainment" pageSize={6} /></Route>
              <Route exact path="/science"><News key="science" country="in" category="science" pageSize={6} /></Route>
        </Switch> */}


        

  {/* ......version@6.... */}
  <div className="bg bg-primary">
  <Navbar />
  <Routes>
    <Route path="/" element={<News key="general" country="in" category="general" pageSize={6}/>} />
    <Route path="/business" element={<News key="business"country="in" category="business" pageSize={6}/>} />
    <Route path="/health" element={<News key="health"country="in" category="health" pageSize={6}/>} />
    <Route path="/sports" element={<News key="sports" country="in" category="sports" pageSize={6}/>} />
    <Route path="/technology" element={<News key="technology" country="in" category="technology" pageSize={6}/>} />
    <Route path="/entertainment" element={<News key="entertainmnet" country="in" category="entertainment" pageSize={6}/>} />
    <Route path="/science" element={<News key="science" country="in" category="science" pageSize={6}/>} />

  </Routes>
  </div>
      </>
    );
  }
}

export default App;

