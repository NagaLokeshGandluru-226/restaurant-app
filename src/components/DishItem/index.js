import './index.css'

const DishItem = props => {
  const {
    dishDetails,
    cartItems,
    addItemToCart,
    removeItemFromCart,
  } = props

  const {
    dishId,
    dishName,
    dishPrice,
    dishCurrency,
    dishDescription,
    dishImage,
    dishCalories,
    addonCat,
    dishAvailability,
  } = dishDetails

  const onIncrease = () => {
    addItemToCart(dishDetails)
  }

  const onDecrease = () => {
    removeItemFromCart(dishDetails)
  }

  const getQuantity = () => {
    const cartItem = cartItems.find(
      eachItem => eachItem.dishId === dishId,
    )

    if (cartItem) {
      return cartItem.quantity
    }

    return 0
  }

  return (
    <li className="dish-item">
      <div className="dish-details">
        <h1>{dishName}</h1>

        <p>
          {dishCurrency} {dishPrice}
        </p>

        <p>{dishDescription}</p>

        {dishAvailability ? (
          <>
            <div className="controller">
              <button type="button" onClick={onDecrease}>
                -
              </button>

              <p>{getQuantity()}</p>

              <button type="button" onClick={onIncrease}>
                +
              </button>
            </div>

            {addonCat.length !== 0 && (
              <p>Customizations available</p>
            )}
          </>
        ) : (
          <p>Not available</p>
        )}
      </div>

      <p>{dishCalories} calories</p>

      <img
        src={dishImage}
        alt={dishName}
        className="dish-image"
      />
    </li>
  )
}

export default DishItem