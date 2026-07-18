import { useEffect, useState } from "react";

export default function Joker() {
  let [joke, setJoke] = useState({});
  const URL = "https://official-joke-api.appspot.com/random_joke";

  const getNewJoke = async () => {
    let response = await fetch(URL);
    let jsonResponse = await response.json();
    setJoke({
      setup: jsonResponse.setup,
      punchline: jsonResponse.punchline,
    });
   
  };
  useEffect(() => {
    async function getFirstJoke(){
    const response = await fetch(URL);
    const jsonResponse = await response.json();
    console.log(jsonResponse);
    setJoke({
      setup: jsonResponse.setup,
      punchline: jsonResponse.punchline,
    });
}
    getFirstJoke();
  }, []);
 

  return (
    <div>
      <h1>Joker!</h1>

      <p>{joke.setup}</p>
      <p>{joke.punchline}</p>

      <button onClick={getNewJoke}>New Joke</button>
    </div>
  );
}