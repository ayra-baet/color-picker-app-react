import { useState } from "react";

function ColorPicker() {
    const [color, setColor] = useState("#FFFFFF");

    function handleColorChange(event) {
        setColor(event.target.value);
    }

    return(
        <div className="color-picker-container">
          <h1>Color Picker App</h1>
          <div className="color-display" style={{ backgroundColor: color }}>
            <p>Selected Color: {color}</p>
          </div>

          <label htmlFor="color">Select a color:</label>
          <input
            id="color" 
            type="color"
            value={color}
            onChange={handleColorChange}
          /> 
        </div>
    );
}

export default ColorPicker;