import React from 'react'
import TextForm from '../TextForm'

export default function AlertDemo2(props) {
  return (
    <div>
      <div class={`alert alert-${props.alert.typ} alert-dismissible fade show`} role="alert">
        <strong>{props.alert.typ}</strong>: {props.alert.msg}
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
      </div>
      <TextForm alertFunc={props.alertFunc}/>
    </div>
  )
}
