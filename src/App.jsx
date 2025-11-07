import React from "react"
import "./App.css";
function App() {
    let currentDate = new Date();
    currentDate = currentDate.getHours();
    let greeting = "";
    
    if(currentDate>=1 && currentDate<12){
       greeting = "Good Morning";
    }else if(currentDate>=12 && currentDate<19)
      greeting = "Good Afternoon"
      else{
       greeting = "good Night"
      };
 

    return (
        <div className="App">
            <h1>Hello Sir , {greeting}</h1>
        </div>
    )
}
export default App
