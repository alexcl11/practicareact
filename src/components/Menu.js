import React, { Component } from 'react'
import { NavLink } from 'react-router-dom'
import Global from '../Global'
import axios from 'axios';

export default class Menu extends Component {

    urlSeries = Global.urlSeries;

    state = {
        series: []
    }

    loadSeries = () => {
        axios.get(this.urlSeries).then(response => {
            this.setState({
                series: response.data
            })
        })
    }

    componentDidMount = () => {
        this.loadSeries()
    }
  render() {
    return (
        <nav className="navbar navbar-expand-lg bg-body-tertiary">
            <div className="container-fluid">
                <NavLink className="navbar-brand" to="/">Navbar</NavLink>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                    <li className="nav-item">
                    <NavLink className="nav-link active" aria-current="page" to="/">Home</NavLink>
                    </li>
                    <li className="nav-item">
                    <NavLink className="nav-link" to="/createpersonaje">Nuevo Personaje</NavLink>
                    </li>
                    <li className="nav-item">
                    <NavLink className="nav-link" to="/updatepersonaje">Modificar Personaje</NavLink>
                    </li>
                    <li className="nav-item dropdown">
                    <NavLink className="nav-link dropdown-toggle" to="" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                        Series
                    </NavLink>
                    <ul className="dropdown-menu">
                        {
                            this.state.series.map((serie, index) => {
                                return (<li key={index}><NavLink className="dropdown-item" to={`/serie/${serie.idSerie}`}>{serie.nombre}</NavLink></li>)        
                            })
                        }                        
                    </ul>
                    </li>
                </ul>
                </div>
            </div>
        </nav>
    )
  }
}
