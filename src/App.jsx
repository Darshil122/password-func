import { useState } from "react";
import "./App.css";

function App() {
  const [password, setPassword] = useState("");

  return (
    <div>
    <form>
      <label htmlFor="password">Paasword:</label>{' '}
      <input type="password" placeholder="enter value" id="password" value={password} onChange={(e)=>setPassword(e.target.value)} /><br/><br/>
      </form>
      {password && (
        <p>You enter this password: {password}</p>
      )}
    </div>
  );
}

export default App;