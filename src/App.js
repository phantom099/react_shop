import Header from "./components/Header";
import Footer from "./components/Footer";
import React from "react";
import Items from "./components/Items";
import Categories from "./components/Categories";
import ShowFullItem from "./components/ShowFullItem";

class App extends React.Component {
  constructor(props){
    super(props);
    this.state = {
      orders : [],
      currentItems: [],
      items: [
        {id:1,
        title: 'SynthCone',
        img: 'SynthCone.jpg',
        description: 'lorem ipsum dolor sit amet, consectetur adipiscing elit',
        category: 'stimulator',
        price: 1000,
        },
        {id:2,
        title: 'Black Lace.',
        img: 'BlackLace.jpg',
        description: 'lorem ipsum dolor sit amet, consectetur adipiscing elit',
        category: 'pain negator',
        price: 650,
        },
        {id:3,
        title: 'Syncomp',
        img: 'Syncomp.jpg',
        description: 'lorem ipsum dolor sit amet, consectetur adipiscing elit',
        category: 'antidote',
        price: 650,
        },
        {id:4,
        title: 'Blue glass',
        img: 'BlueGlass.jpg',
        description: 'lorem ipsum dolor sit amet, consectetur adipiscing elit',
        category: 'hallucinogen',
        price: 900,
        },
        {id:5,
        title: 'Smash',
        img: 'Smash.jpg',
        description: 'lorem ipsum dolor sit amet, consectetur adipiscing elit',
        category: 'euphoric',
        price: 100,
        },
      ],
      ShowFullItem: false,
      fullItem: {},
    }

    this.state.currentItems = this.state.items;
    this.addToOrder = this.addToOrder.bind(this);
    this.deleteOrder = this.deleteOrder.bind(this);
    this.chooseCategory = this.chooseCategory.bind(this);
    this.onShowItem = this.onShowItem.bind(this);
  }
  render() {
  return (
   <div className="wrapper">
    <Header orders={this.state.orders} onDelete={this.deleteOrder} />
    <Categories chooseCategory={this.chooseCategory}/>
    <Items onShowItem={this.onShowItem} items={this.state.currentItems} onAdd={this.addToOrder} />
    {this.state.ShowFullItem && <ShowFullItem onAdd={this.addToOrder} onShowItem={this.onShowItem} item={this.state.fullItem}/>}
    <Footer />
   </div>
  );
  }
  deleteOrder(id){
    this.setState({orders: this.state.orders.filter(el => el.id !== id) })
  }

  onShowItem(item) {
    this.setState({fullItem: item})
    this.setState({ShowFullItem: !this.state.ShowFullItem})
  }

  chooseCategory(category) {
    this.setState({currentItems: this.state.items.filter(el => el.category === category || category === 'all')})
  }

  addToOrder(item) {
    console.log(item);
    let isInArray = false
    this.state.orders.forEach(el => { 
      if(el.id === item.id) {
        isInArray = true;
      }
    })
    if(!isInArray)
    this.setState({orders:[...this.state.orders, item]})
  }
}

export default App;