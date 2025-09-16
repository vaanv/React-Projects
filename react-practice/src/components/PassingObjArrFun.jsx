import React from 'react';

function Child({obj, arr, greet}) {
    return (
        <>
        <button onClick = {greet}>Click</button>
        <p>Name:{obj.name} Age: {obj.age} <br/>
        Marks - English: {arr[0].english} Maths: {arr[0].maths}</p>
        </>
    )
}

function PassingObjArrFun () {
    const obj = {
        name: 'Vaan',
        age: 30
    }

    const arr = [{
        english: 80,
        maths: 80
    }];

    const greet = () => {
         alert('Hello!');
    }

    return (
        <Child obj = {obj} arr = {arr} greet = {greet}/>
    )
}

export default PassingObjArrFun;