import React from 'react';

const Greeting = React.memo(({ user }) => {
    console.log("Rendering Greeting!");

    return <h1>Hello, {user.name}!</h1>
}, (prevProps, nextProps) => {
    return prevProps.user.id === nextProps.user.id;
})

export default Greeting;