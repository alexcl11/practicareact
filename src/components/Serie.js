import React, { Component } from 'react'
import Global from '../Global'
import axios from 'axios';
import { NavLink } from 'react-router-dom';

export default class Serie extends Component {

    urlSeries = Global.urlSeries;

    state= {
        serie:[]
    }

    loadSerie = () => {
        let request = `/${this.props.idSerie}`
        axios.get(this.urlSeries+request).then(response => {
            this.setState({
                serie: response.data
            })
        })
    }

    componentDidMount = () => {
        this.loadSerie()
    }

    componentDidUpdate = (oldProps) => {
        if(oldProps.idSerie != this.props.idSerie)
            this.loadSerie()
    }

  render() {
    return (
      <div className='container'>
        <hr></hr>
        
            {
                this.state.serie && 
                (<div className='container'>
                    <img src={this.state.serie.imagen} style={{width:"150px"}} alt={this.state.serie.nombre}/>
                    <h3>{this.state.serie.nombre}</h3>
                    <p>IMBD: {this.state.serie.puntuacion}</p>
                    <NavLink className="btn btn-primary" to={`/personajes/${this.state.serie.idSerie}`}>Personajes</NavLink>
                </div>)
            }
        
      </div>
    )
  }
}
