import { useState } from 'react';
import './App.css';
function App() {

   let [score, scoreFun]= useState(100);
   console.log(score);
   let counter = 10;
   //counter = counter+1;
   //useState


   function incrementCounter(){
      console.log("Iam Incrementing");
      score=score+5;
      scoreFun(score);
      console.log("updated score",score);
      //counter = counter+1;
      //console.log("updated counter:",counter);
   }
  return(
  <div>
    <div className="scoreboard-container flex-center">
       <h1 className="score">{score}</h1>
    </div>
    <div className="flex-center">
        <button className="ScoreButton" onClick={incrementCounter}>+1</button>
     </div>
  </div>
  
 
  );
}

export default App;
