import React from 'react';

class CounterClass extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            count: 0,
            time: new Date().toLocaleTimeString(),
        }
        console.log("constructor: component is being created");
    }

    componentDidMount() {
        console.log("componentDidMount: setting up the timer...");
        this.timerID = setInterval(() => {
            this.setState({ time: new Date().toLocaleTimeString() });
        }, 1000);
    }

    componentDidUpdate(prevProps, prevState) {
        if (prevState.count !== this.state.count) {
            console.log("componentDidUpdate: count changed");
        }
    }

    componentWillUnmount() {
        console.log("componentWillUnmount: cleaning up timer");
        clearInterval(this.timerID);
    }

    render() {
        console.log("render: drawing UI");

        return (
            <div>
                <h2>Function Component Counter</h2>
                <p>Count: {this.state.count}</p>
                <p>Time: {this.state.time}</p>
                <button onClick={() => this.setState(prev => ({ count: prev.count + 1}))}>Increment</button>
            </div>
        );
    }
}

export default CounterClass;