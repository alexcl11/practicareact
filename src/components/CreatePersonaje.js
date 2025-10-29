import React, { Component } from 'react'
import Global from '../Global';
import axios from 'axios';
import { Navigate } from 'react-router-dom';

export default class CreatePersonaje extends Component {

    cajanombre = React.createRef()
    cajaimagen = React.createRef()
    cajaseries = React.createRef()

    urlSeries = Global.urlSeries;
    urlPersonajes = Global.urlPersonajes;

    state = {
        series: [],
        status: false
    }

    loadSeries = () => {
        axios.get(this.urlSeries).then(response => {
            this.setState({
                series: response.data
            })
        })
    }

    createPersonaje = (event) => {
        event.preventDefault()
        console.log("Dentro create")
        let personaje = {
            idPersonaje: 0, 
            nombre: this.cajanombre.current.value,
            imagen: this.cajaimagen.current.value,
            idSerie: parseInt(this.cajaseries.current.value)
        }
        axios.post(this.urlPersonajes, personaje).then(response => {
            alert("Se ha creado correctamente")
            this.setState({
                status: true
            })
        })
    }

    componentDidMount = () => {
        this.loadSeries()
    }

  render() {
    if(this.state.status){
        return <Navigate to={`/personajes/${this.cajaseries.current.value}`}/>
    }
    return (
      <div className='container'>
        <h1>Crear Personaje</h1>
        <hr></hr>
        <label>Nombre</label>
        <input className='form-control' type='text' ref={this.cajanombre}/>
        <label>Imagen</label>
        <input className='form-control' type='text' ref={this.cajaimagen}/>
        <label>Serie</label>
        <select className='form-select' ref={this.cajaseries}>
            {
                this.state.series.map((serie, index)=>{
                    return (<option key={index} value={serie.idSerie}>{serie.nombre}</option>)
                })
            }
        </select>
        <button onClick={this.createPersonaje} className='btn btn-success' >Crear Personaje</button>
      </div>
    )
  }
}
