import React, {useState, useEffect} from 'react';
import '../styles/ToggleButton.css';

function ToggleButton() {

    const [toggle, setToggle] = useState(true);

   const toggleButton = () => {
        setToggle((prev) => !prev);
    }

    useEffect(() => {
        if (toggle) {
            document.body.classList.add('light-mode');
        } else {
           document.body.classList.remove('light-mode');
        }
    }, [toggle]);
    

    return (
      <>
        <button id="toggleBtn" onClick={toggleButton}>
            {toggle ? "Light Mode" : "Dark Mode"}
        </button>
      </>
    )
}

export default ToggleButton;
