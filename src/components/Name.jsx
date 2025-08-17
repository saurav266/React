import React, { useState } from 'react'

const Name = () => {
    const [name, setName] = useState('')

    // Function to handle input change and update name
    const handleNameChange = (e) => {
        setName(e.target.value)
    }

    const change = () => {
        setName("")
    }

    return (
        <>
        <div>
            <h1>Enter your name {name}</h1>
            <input
                type="text"
                value={name}
                onChange={handleNameChange} // Use the new function here
            />
            <p>Your name is: {name}</p>
            <button onClick={change}>Clear Name</button>
        </div>
        </>
    )
}

export default Name