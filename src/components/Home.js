import React, { Component } from 'react'
import homepicture from './../assets/homepicture.png'
export default class Home extends Component {
  render() {
    return (
      <div>
        <h1>Home</h1>
        <img src={homepicture} alt='Home'/>
      </div>
    )
  }
}
