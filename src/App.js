import './App.css';

import React, { Component } from 'react';
import NavBar from './components/NavBar';
import News from './components/News';
import { BrowserRouter as Router, Switch, Route } from "react-router-dom";
import LoadingBar from 'react-top-loading-bar';

export default class App extends Component {
  pageSize = 5;

  state = { progress: 0 }

  setProgress = (progress) => {
    this.setState({ progress });
  }

  render() {
    const apiKey = process.env.REACT_APP_NEWS_API
    return (
      <Router>
        <NavBar />
        <LoadingBar
          height={3}
          color='#f11946'
          progress={this.state.progress}
        />

        <Switch>
          <Route exact path="/">
            <News setProgress={this.setProgress} apiKey={apiKey} key="general" pageSize={this.pageSize} country="us" category="general" />
          </Route>
          <Route exact path="/business">
            <News setProgress={this.setProgress} apiKey={apiKey} key="business" pageSize={this.pageSize} country="us" category="business" />
          </Route>
          <Route exact path="/entertainment">
            <News setProgress={this.setProgress} apiKey={apiKey} key="entertainment" pageSize={this.pageSize} country="us" category="entertainment" />
          </Route>
          <Route exact path="/general">
            <News setProgress={this.setProgress} apiKey={apiKey} key="general" pageSize={this.pageSize} country="us" category="general" />
          </Route>
          <Route exact path="/health">
            <News setProgress={this.setProgress} apiKey={apiKey} key="health" pageSize={this.pageSize} country="us" category="health" />
          </Route>
          <Route exact path="/science">
            <News setProgress={this.setProgress} apiKey={apiKey} key="science" pageSize={this.pageSize} country="us" category="science" />
          </Route>
          <Route exact path="/sports">
            <News setProgress={this.setProgress} apiKey={apiKey} key="sports" pageSize={this.pageSize} country="us" category="sports" />
          </Route>
          <Route exact path="/technology">
            <News setProgress={this.setProgress} apiKey={apiKey} key="technology" pageSize={this.pageSize} country="us" category="technology" />
          </Route>
        </Switch>
      </Router>
    )
  }
}
