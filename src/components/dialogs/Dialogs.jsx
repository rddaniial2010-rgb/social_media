import React from 'react';
import './dialogs.css';
import DialogPersona from './dialogsPersona/DialogPersona';

let dialogsNames = [
    {
        name: "Islam Mackhachev",
        id: "1"
      },
      {
        name: "Adulmanap Nurmagomedov",
        id: "2"
      },
      {
        name: "Conor Mcgregor",
        id: "3"
      },
      {
        name: "Daniial Radzhabov",
        id: "4"
      },
      {
        name: "Umar Nurmagomedov",
        id: "5"
      }
]


export default function Dialogs(){
    return(
         <div className='dialogs profile-container'>
                <div className='dialogs-names'>
                    {/* <DialogPersona id={dialogsNames[0].id} name={dialogsNames[0].name}/>
                     <DialogPersona id={dialogsNames[1].id} name={dialogsNames[1].name}/>
                      <DialogPersona id={dialogsNames[2].id} name={dialogsNames[2].name}/> */}
                      
                   {dialogsNames.map((el)=> <DialogPersona id={el.id} name={el.name}/>)}

                    {/* <p className='mackhachev'>Islam Makhachev</p>
                    <p className='abdulmanap'>Abdulmanap Nurmagomedov</p>
                    <p className='mcgregor'>Conor Mcgregor</p> */}

                </div>

                <div className='dialogs-messages'>
                    <p className='messages'>
                        lets go get food.
                    </p>
                    <p className='messages'>
                        TIme to train.
                    </p>
                    <p className='messages'>
                        Lets fight!
                    </p>

                </div>

                <div className='dialogs-input'>
                    <input className='answer' placeholder='Enter your message' type="text" />
                    <button className='send'>Send message</button>
                </div>
            </div>
    )
}