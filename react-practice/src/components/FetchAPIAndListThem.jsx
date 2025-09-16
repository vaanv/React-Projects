import React, { useEffect, useState } from 'react';

function FetchAPIAndListThem() {
    const [data, setData] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAPI = async () => {
            try {
                const response = await fetch('https://jsonplaceholder.typicode.com/todos/1');
                data = await response.json();
                setData(data);
                setLoading(false);
            } catch (error) {
                console.log(error);
            }
        }
        fetchAPI();
    }, []);

    return (
        <ul>
            {loading ? <p>Loading...</p> : (
                data.map((item) => (
                    <li key={item.id}>{item.title}</li>
                ))
            )}
        </ul>
    );
}

export default FetchAPIAndListThem;


//When you use curly braces {} in an arrow function, it expects a return.
//Otherwise, you should remove the curly braces and use parentheses () for implicit return.