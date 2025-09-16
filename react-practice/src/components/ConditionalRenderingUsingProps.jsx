import React from 'react';

function Child({ usr }) {
    return (
        <>
            {usr.isLoggedIn ? (
                <p> Welcome {usr.userName} </p>
            ) : (
                <p> Please login {usr.userName} </p>
            )}
        </>
    );
}


function ConditionalRenderingUsingProps() {
    const user = {
        isLoggedIn: true,
        userName: 'Vaan'
    }


    return (
        <Child usr={user} />
    );
}

export default ConditionalRenderingUsingProps;