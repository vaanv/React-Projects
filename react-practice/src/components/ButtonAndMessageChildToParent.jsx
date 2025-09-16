import React from 'react';

function Child ({msg}) {
    return (
        <>
        <button onClick = {msg}>Click here</button>
        </>
    )
}

function ButtonAndMessageChildToParent () {
    const message = () => {
        alert('Hello');
    };

    return (
        <Child msg = {message} />
    )

}

export default ButtonAndMessageChildToParent;