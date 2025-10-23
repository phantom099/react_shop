import React, {useState} from 'react'
import { FaShoppingCart } from 'react-icons/fa'
import Order from './Order'; 

const showOrders = (props) => {
  let summa = 0
  props.orders.forEach(el => summa += el.price)
  return(<div>
    {props.orders.map(el => (
      <Order onDelete={props.onDelete} item={el} key={el.id} />
    ))}
    <p className='summa'>Total: {summa} eb</p>
  </div>)
}

const showNothing = () => {
  return (<div className='empty'>
    <h2>Cart is empty</h2>
  </div>)
}

export default function Header(props) {
  let[cartOpen, setCartOpen] = React.useState(false)

  return (
  <header>
    <div>
        <span className='logo'>Stims</span>
        <ul className='nav'>
            <li><a href="#">contacts</a></li>
            <li><a href="#">about us</a></li>
            <li><a href="#">more</a></li>
        </ul> 
        <FaShoppingCart onClick={()=> setCartOpen(cartOpen = !cartOpen)} className={`shop-cart-button ${cartOpen && 'active'}`} /> 
          {cartOpen && (
            <div className='shop-cart'>
             {props.orders.length > 0 ? showOrders(props) : showNothing()}
            </div>
          )}  
    </div>
    <div className='presentation'>
    </div>
  </header>
  )
}
