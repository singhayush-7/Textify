 import React,{useState} from 'react'
 
 
 export default function Textform(props) {
     const handleUpClick=()=>{
        let newText=text.toUpperCase();
        setText(newText)

     }
     const handleloClick=()=>{
      let newText=text.toLowerCase();
      setText(newText)

   }
   const handleclearClick=()=>{
    let newText="";
    setText(newText)

 }
  const handleCopy = () => {
  navigator.clipboard.writeText(text);
  alert("Text copied to clipboard!");
};

//     const handlePaste = async () => {
//   const pastedText = await navigator.clipboard.readText();
//   setText(prev => prev + pastedText);
// };
   
  

     const handleOnChange=(event)=>{
        setText(event.target.value)
       
     }
     const [count, setCount] = useState(0);

    const[text,setText]=useState("");
    // setText("new twxt");
   return (
   <>
     <div className='container' style={{color:props.mode==="dark"?"white":"black"}}onChange={handleOnChange} >
      <h1 >{props.heading}</h1>
<div className="mb-3">
  <label htmlFor="mybox" className="form-label"></label>
  <textarea className="form-control"  value={text} style={{backgroundColor:props.mode==="dark"?"grey":"white", color:props.mode==="dark"?"white":"black"}}onChange={handleOnChange} id="mybox" rows="8"></textarea>
 
</div>
<div   disabled={text.length===0} className="btn btn-primary mx-1 my-1" onClick={handleUpClick}>Convert to upperCase</div>
<div    disabled={text.length===0} className="btn btn-primary mx-1 my-1" onClick={handleloClick}>Convert to lowerCase</div>
<div     disabled={text.length===0} className="btn btn-primary mx-1 my-1" onClick={handleclearClick}>Clear Text</div>
 <div     disabled={text.length===0} className="btn btn-primary mx-1 my-1" onClick={handleCopy}>Copy text</div>
 {/* <div     disabled={text.length===0} className="btn btn-primary mx-1 my-1" onClick={handlePaste}>Paste text</div> */}
     </div>
     <div style={{ color:props.mode=="dark"?"white":"black"}} className="container" my-3="true" >
      <h1>Your text summary</h1>
      <p>{text.split(/\s+/).filter((element)=>{return element.length!=0}).length} words and  {text.length} characters</p>
      <p>{0.008 * text.split(" ").filter((element)=>{return element.length!=0}).length} Minutes Read</p>
      <h2>Preview</h2>
      <p>{text.length>0?text:"Nothing to preview"}</p>
      
     </div>
     </>
   ) 
 }
 

 