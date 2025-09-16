import React, { useState } from 'react';

function ConditionalRenderButtonHideAndShow () {
    const [isVisible, setIsVisible] = useState(false); 

    return (
        <div>
        <button onClick = {() => {
            setIsVisible(!isVisible)}
        }
        >
        {isVisible ? 'Show' : 'Hide'} Message
        </button>

        {isVisible && <p>Hello!</p>} 
        </div>
    )
}


export default ConditionalRenderButtonHideAndShow;