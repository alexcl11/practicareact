import React, { Component } from 'react'
import { BrowserRouter, Routes, Route, useParams } from 'react-router-dom'
import Menu from './components/Menu'
import Home from './components/Home'
import Serie from './components/Serie'
import Personajes from './components/Personajes'
import CreatePersonaje from './components/CreatePersonaje'
import UpdatePersonaje from './components/UpdatePersonaje'

export default class Router extends Component {
  render() {
    function SerieElement() {
        let {id} = useParams()
        return <Serie idSerie={id}/>
    }
    function PersonajesElement() {
        let {id} = useParams()
        return <Personajes idSerie={id}/>
    }
    return (
      <BrowserRouter>
      <Menu/>
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/serie/:id" element={<SerieElement/>}/>
            <Route path="/personajes/:id" element={<PersonajesElement/>}/>
            <Route path="/createpersonaje" element={<CreatePersonaje/>}/>
            <Route path="/updatepersonaje" element={<UpdatePersonaje/>}/>
        </Routes>
      </BrowserRouter>
    )
  }
}
