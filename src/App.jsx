import React from 'react';
import Welcome from './components/Welcome';
import Login from './components/Login';


function App() {
  const isLoggedIn = true;

  return (
    <div>
      {isLoggedIn ? <Welcome /> : <Login />}
    </div>
  );
}

export default App;
