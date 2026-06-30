// import React from "react";
import { useState, useRef} from "react";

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
  // Handling copy method 1
  const textRef = useRef(null);
  const handleCopy = async () => {
  await navigator.clipboard.writeText(textRef.current.value);
  props.alertFunc("Copied to Clipboard","warning"); //If no one passes this props, no issue.
  }
  // Handling copy method 2
  const handleCopy2=()=>{
    var text = document.getElementById("myBox");
    text.select();
    navigator.clipboard.writeText(text.value);
  }
  return (
    <div>
      <h1 className="textHeadingClass">{props.heading} V {text}</h1>
      <div className="mb-3">
        <textarea className="form-control" id="myBox" rows="8" value={text} onChange={nemChange} ref={textRef}></textarea>
      </div>
      <button className="btn btn-primary" onClick={handleClick}>Convert to Uppercase</button>
      <button className="btn btn-primary" onClick={handleCopy}>Copy Text</button>
      <button className="btn btn-primary" onClick={handleCopy2}>Copy Text 2</button>
    </div>
  );
}
/*
If Nem changes the heading props in App.js then the textArea content won't get refreshed. Because the inner content.
*/
