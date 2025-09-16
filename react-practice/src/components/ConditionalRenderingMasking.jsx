import React, { useEffect, useState } from 'react';

function ConditionalRenderingMasking () {
    const [loading, setLoading] = useState(true);
    const [data, setData] = useState('');

    useEffect(() => {
        setTimeout(() =>{
            setData('Data fetched successfully');
            setLoading(false);
        }, 1000);
    }, []);

    return (
        <div>
            {loading ? <p>Loading...</p>: <p>{data}</p>}
        </div>
    );
}

export default ConditionalRenderingMasking;
