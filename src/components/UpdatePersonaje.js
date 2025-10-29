import React, { Component } from 'react'
import Global from '../Global';
import axios from 'axios';
import { Navigate } from 'react-router-dom';

export default class UpdatePersonaje extends Component {
    selectSeries = React.createRef()
    selectPersonajes = React.createRef()

    urlSeries = Global.urlSeries;
    urlPersonajes = Global.urlPersonajes;
    state = {
        series: [],
        personajes: [],
        status: false
    }

    loadSeries = () => {
        axios.get(this.urlSeries).then(response => {
            this.setState({
                series: response.data
            })
        })
    }
    loadPersonajes = () => {
        axios.get(this.urlPersonajes).then(response => {
            this.setState({
                personajes: response.data
            })
        })
    }

    updatePersonajes = (event) => {
        event.preventDefault();
        let idPersonaje = parseInt(this.selectPersonajes.current.value)
        let idSerie = parseInt(this.selectSeries.current.value)
        console.log(`/${idPersonaje}/${idSerie}`)
        axios.put(this.urlPersonajes+`/${idPersonaje}/${idSerie}`).then(response => {
            alert("Se ha modificado correctamente")
            this.setState({
                status:true
            })
        })
        
        
    }


    componentDidMount = () => {
        this.loadSeries()
        this.loadPersonajes()
    }
  render() {
    if(this.state.status)
        return <Navigate to={`/personajes/${parseInt(this.selectSeries.current.value)}`}/>
    return (
      <div className='container'>
        
            <h1>Modificar Personajes</h1>
            <hr></hr>
            <label>Serie</label>
            <select className='form-select' ref={this.selectSeries}>
                {
                    this.state.series.map((serie, index)=>{
                        return (<option key={index} value={serie.idSerie}>{serie.nombre}</option>)
                    })
                }
            </select>
            <label>Personaje</label>
            <select className='form-select' ref={this.selectPersonajes}>
                {
                    this.state.personajes.map((personaje, index)=>{
                        return (<option key={index} value={personaje.idPersonaje}>{personaje.nombre}</option>)
                    })
                }
            </select>
            <button onClick={this.updatePersonajes} className='btn btn-success'>Modificar</button>
        
      </div>
    )
  }
}
