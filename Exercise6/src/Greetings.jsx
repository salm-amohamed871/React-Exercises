import { useState, useEffect } from "react";

const Greetings =()=>{
    const [name, setName] = useState("")
    const [greeting, setGreeting] = useState('hello')

    useEffect(()=>{
        if(!name){
            document.title = "welcome"

        }else{
            document.title = `${greeting}, ${name}`
        }
    },[name, greeting])

    return(
        <div>
            <h2>Enter Your Name:</h2>

            <input 
            type="text"
            value={name}
            onChange={(e)=>setName(e.target.value)}
             />


            <h2>Choose a Greeting:</h2>
                <input
                type="text"
                value={greeting}
                onChange={(e) => setGreeting(e.target.value)}
                />
        </div>
    );
};
export default Greetings;