import React from "react";

export default function AlertDemo(props) {
  return (
    <div>
      {/* <div class="alert alert-warning alert-dismissible fade show" role="alert"> */}
      <div class={`alert alert-${props.alert.typ} alert-dismissible fade show`} role="alert">
        <strong>{props.alert.typ}</strong>: {props.alert.msg}
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
      </div>
    </div>
  );
}

/*
      props.alert && <div class={`alert alert-${props.alert.typ} alert-dismissible fade show`} role="alert">
      Related to setting initial value as null in const defining alert and setAlert. But didn't work as the tutorial.
*/