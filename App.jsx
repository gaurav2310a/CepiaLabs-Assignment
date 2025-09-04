import { useState } from "react";
import { sculptureList } from "./data";
import "./App.css";


function App() {
  const [index, setIndex] = useState(0)


  const [showMore, setShowMore] = useState(false)

  //A state variable to retain the data between renders
  // A state setter function to update variable and trigger React to render the component again 

  function handleClick(){
    setIndex(index < sculptureList.length - 1 ? index + 1 : 0)
  } // event handler is updating the local variable, index. 
  function handlePrevClick(){
    setIndex(index > 0 ? index - 1 : sculptureList.length - 1)
  }

  let sculpture = sculptureList[index];
  

  function handleMoreClick(){
    setShowMore(!showMore) // fasle -> true, true -> false
  }// just another event handler that will help us to show the description 
  return (
    <>
      <button onClick={handlePrevClick}>prev</button>
      <button onClick={handleClick}>next</button>
      <h2>
        <i>{sculpture.name}</i> by {sculpture.artist}
      </h2>
      <h3>
        ({index + 1} of {sculptureList.length})
      </h3>
      <h5>To see more, click on the image</h5>
      <img 
        src={sculpture.url}
        alt={sculpture.alt}
        onClick={handleMoreClick}
        style={{ cursor: 'pointer' }}
        width={400}
        height={400}
      /> 
      <br></br>
      
        {showMore && <p>{sculpture.description}</p>}
        
        {/* showmore -> true */}
        {/*conditional rendering */}
    </>
  );
}

// show -> true => show the content 
// showmore -> false => hide the content

export default App;


// useState, as well as any other function starting with "use", is called Hook. 