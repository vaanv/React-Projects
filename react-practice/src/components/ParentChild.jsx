import React from 'react';

function Child({message}) {
    return (
       <>
        <h2>Child Component</h2>
        <h3>Message: {message}</h3>
       </> 
    )
}

function ParentChild() {
    const parentMessage = "Hello, I'm the message from parent";

    return (
        <>
            <h1>Parent Component</h1>
            <Child message={parentMessage} />
        </>

    )
}

export default ParentChild;