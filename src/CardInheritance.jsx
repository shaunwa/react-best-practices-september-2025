import React from 'react';

// DO NOT DO THIS!!
class Card extends React.Component {
    render() {
        return (
            <div style={{ border: "1px solid gray", padding: "1rem", margin: "1rem" }}>
                <h2>{this.props.title}</h2>
                <div>{this.renderContent()}</div>
            </div>
        )
    }

    renderContent() {
        return null;
    }
}

export class ProfileCard extends Card {
    renderContent() {
        return (
            <div>
                <h3>{this.props.name}</h3>
                <p>{this.props.bio}</p>
            </div>
        )
    }
}

export class ProductCard extends Card {
    renderContent() {
        return (
            <div>
                <p>{this.props.name}</p>
                <p>{this.props.description}</p>
            </div>
        );
    }
}
