import "./dialogPersona.css"
import React from 'react';
import {NavLink} from "react-router-dom"

export default function DialogPersona(props){
    return(
        <div className='mackhachev'>
            <NavLink to={`/dialogs/${props.id}`}>{props.name}</NavLink>
        </div>
    )
}