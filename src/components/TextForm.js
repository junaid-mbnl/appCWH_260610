// import React from "react";
import { useState } from "react";

export default function TextForm(props) {
  const [text, mysetText] = useState("This is default text"); //returns two things - value to text and function to change it to mysetText
//   mysetText("This is good."); //Try to uncomment it and see what happens.
  const nemChange = (nemevent)=>{
    //the event argument is found for free for event object, for example here onChange.
    // mysetText(nemevent.target.value+"x");
    mysetText(nemevent.target.value);
    console.log("Change happened.")
  }

  const handleClick = (nemevent)=>{
    let newText = text.toUpperCase();
    mysetText(newText);
  }
  return (
    <div>
      <h1 className="textHeadingClass">{props.heading} V {text}</h1>
      <div className="mb-3">
        <textarea className="form-control" id="myBox" rows="8" value={text} onChange={nemChange}></textarea>
      </div>
      <button className="btn btn-primary" onClick={handleClick}>Convert to Uppercase</button>
    </div>
  );
}
/*
If Nem changes the heading props in App.js then the textArea content won't get refreshed. Because the inner content.
*/