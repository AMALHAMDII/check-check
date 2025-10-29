import React from 'react';
import Name from './Name';
import Price from './Price';
import Description from './Description';
import Image from './Image';
import './index.css';

function App() {
  const firstName = "Amal"; // Change-le pour tester sans prénom

  return (
    <div className="container">
      <div className="card">
        <Image />
        <Name />
        <Price />
        <Description />
      </div>

      <div className="message">
        <h3>{firstName ? `Hello, ${firstName}!` : "Hello, there!"}</h3>

        {firstName && (
          <img
            src="https://cdn-icons-png.flaticon.com/512/1995/1995515.png"
            alt="hello"
            className="hello-img"
          />
        )}
      </div>
    </div>
  );
}

export default App;
