import React from 'react'
import { useState} from 'react';
import AlertDemo from './AlertDemo'
import AlertDemo2 from './AlertDemo2';

export default function AlertMainPage() {

    const [alert, setAlert] = useState({msg:"Done",typ:"success"});
    // const [alert, setAlert] = useState(null);
    const showAlert=(messgae, iskatype)=>{
        setAlert({
            //Yes, making an object.
            msg: messgae,
            typ: iskatype, //Could have been type:type same
            })
        setTimeout(() => {
            setAlert({msg:"Default message",typ:"success"});
        }, 1500);
        //When showAlert is called, AlertMainPage has to rerender because its state is changing, so the first <AlertDemo> has to show this time as it is responsible.
    }
    return (
        <div>
        <AlertDemo alert={alert}/>
        <AlertDemo2 alert={alert} alertFunc={showAlert}/>
        </div>
    )
}
