import React, { Component } from 'react'
import { NavLink } from 'react-router-dom'
import Global from '../Global'
import axios from 'axios'

export default class Personajes extends Component {

    urlSeries = Global.urlSeries

    state = {
        personajes: []
    }

    loadPersonajes = () => {
        let request = `/personajesserie/${this.props.idSerie}`;
        axios.get(this.urlSeries+request).then(response => {
            this.setState({
                personajes: response.data
            })
        })
    }

    componentDidMount = () => {
        this.loadPersonajes()
    }

    componentDidUpdate = (oldProps) => {
        if(oldProps.idSerie != this.props.idSerie)
            this.loadPersonajes()
    }

  render() {
    return (
        <div className='container'>
            <h1>Personajes de {this.props.idSerie}</h1>
            <hr></hr>
            <NavLink className="btn btn-danger" to={`/serie/${this.props.idSerie}`}>Volver a serie</NavLink>
            {
                this.state.personajes &&
                (<table className='table'>
                    <thead>
                        <tr>
                            <th>Personaje</th>
                            <th>Imagen</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            this.state.personajes.map((personaje, index) => {
                                return (<tr key={index}>
                                            <td>{personaje.nombre}</td>
                                            <td><img src={personaje.imagen} style={{width:"100px", height:"100px"}} alt={personaje.nombre}/></td>
                                        </tr>)
                            })
                        }
                    </tbody>
                </table>)
            }
        </div>
    )
  }
}
