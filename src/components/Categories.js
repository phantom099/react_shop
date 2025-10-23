import React, { Component } from 'react'

export class Categories extends Component {
    constructor(props) {
        super(props);
        this.state = {
            categories: [
                {
                    key: 'all',
                    name: 'All',
                },
                {
                    key: 'stimulator',
                    name: 'Stimulator',
                },
                {
                    key: 'pain negator',
                    name: 'Pain Negator',
                },
                {
                    key: 'antidote',
                    name: 'Antidote',
                },
                {
                    key: 'hallucinogen',
                    name: 'Hallucinogen',
                },
                {
                    key: 'euphoric',
                    name: 'Euphoric',
                },
            ]
        }
    }

  render() {
    return (
      <div className='categories'>
        {this.state.categories.map(el => (
            <div key={el.key} onClick={() => this.props.chooseCategory(el.key)}>{el.name}</div>
        ))}
      </div>
    )
  }
}

export default Categories
