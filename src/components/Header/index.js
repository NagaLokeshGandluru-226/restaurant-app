import './index.css'

const Header = props => {
  const {cartItems} = props

  const getCartCount = () =>
    cartItems.reduce(
      (accumulator, eachItem) => accumulator + eachItem.quantity,
      0,
    )

  return (
    <nav className="nav-bar">
      <h1>UNI Resto Cafe</h1>

      <div className="orders-container">
        <p>My Orders</p>

        <div className="cart-container">
          <p>{getCartCount()}</p>
        </div>
      </div>
    </nav>
  )
}

export default Header
