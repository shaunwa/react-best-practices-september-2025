import React from 'react';

class GreetingClass extends React.PureComponent {
    render() {
        console.log("Rendering Greeting!");
        return <h1>Hello, {this.props.name}!</h1>
    }
}

export default GreetingClass;