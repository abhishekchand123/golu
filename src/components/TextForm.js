import React, {useState} from 'react';


export default function TextForm(props) {
  const handleUpClick = ()=>{
    // console.log("Uppercase was clicked" + text)
    let newText = text.toUpperCase();
    setText(newText)
    // setText("Uppercase was clicked on handleUpclick");

  }

  const handleLoClick = ()=>{
    // console.log("Uppercase was clicked" + text)
    let newText = text.toLowerCase();
    setText(newText)
    // setText("Uppercase was clicked on handleUpclick");

  }
  
    const handleOnChange = (event)=>{
    // console.log("on chnage");
    setText(event.target.value);
  }
  const [text, setText] = useState("");
  console.log(props.mode);

  
  return (
    <>
    <div className="container" style={{color:props.mode==='dark'?'white':'black'}}>
        <h1>{props.heading}</h1>
        <div className="mb-3">

        <textarea className="form-control" value={text} onChange={handleOnChange} style={{backgroundColor: props.mode==='dark'?'grey':'white'}} id="MyBox" rows="8"></textarea>
        </div>
        <button className="btn btn-primary mx-1"onClick={handleUpClick}>Convert To Uppercase</button>
        <button className="btn btn-primary mx-1"onClick={handleLoClick}>Convert To Lowercase</button>
    </div>
    <div className="container" style={{color: props.mode==='dark'?'white':'black'}}>
      <h1>Your Text Summary</h1>
      <p>{text.split(" ").length} words, and {text.length} charecter</p>
      <p>{0.008 * text.split(" ").length}Minutes Read</p>
      <h2>Preview</h2>
      <p>{text}</p>
    </div>

    </>

  
  )
}


