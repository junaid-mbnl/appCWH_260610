import React from 'react'
import TextForm from '../TextForm'

export default function AlertDemo2(props) {
  return (
    <div>
      <TextForm alertFunc={props.alertFunc}/>
    </div>
  )
}
