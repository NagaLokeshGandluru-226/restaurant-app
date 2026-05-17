import {useEffect, useState} from 'react'

import Header from '../Header'
import DishItem from '../DishItem'

import './index.css'

const apiUrl =
  'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details'

const Home = () => {
  const [menuList, setMenuList] = useState([])
  const [activeTabId, setActiveTabId] = useState('')
  const [cartItems, setCartItems] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    getMenuList()
  }, [])

  const formatData = data =>
    data.map(eachCategory => ({
      menuCategory: eachCategory.menu_category,
      menuCategoryId: eachCategory.menu_category_id,
      categoryDishes: eachCategory.category_dishes.map(eachDish => ({
        dishId: eachDish.dish_id,
        dishName: eachDish.dish_name,
        dishPrice: eachDish.dish_price,
        dishImage: eachDish.dish_image,
        dishCurrency: eachDish.dish_currency,
        dishCalories: eachDish.dish_calories,
        dishDescription: eachDish.dish_description,
        dishAvailability: eachDish.dish_Availability,
        dishType: eachDish.dish_Type,
        addonCat: eachDish.addonCat,
      })),
    }))

  const getMenuList = async () => {
    const response = await fetch(apiUrl)
    const data = await response.json()

    const updatedData = formatData(data[0].table_menu_list)

    setMenuList(updatedData)
    setActiveTabId(updatedData[0].menuCategoryId)
    setIsLoading(false)
  }

  const addItemToCart = dish => {
    const isItemExists = cartItems.find(
      eachItem => eachItem.dishId === dish.dishId,
    )

    if (isItemExists) {
      setCartItems(prevState =>
        prevState.map(eachItem => {
          if (eachItem.dishId === dish.dishId) {
            return {
              ...eachItem,
              quantity: eachItem.quantity + 1,
            }
          }

          return eachItem
        }),
      )
    } else {
      const updatedDish = {...dish, quantity: 1}

      setCartItems(prevState => [...prevState, updatedDish])
    }
  }

  const removeItemFromCart = dish => {
    const isItemExists = cartItems.find(
      eachItem => eachItem.dishId === dish.dishId,
    )

    if (isItemExists) {
      setCartItems(prevState =>
        prevState
          .map(eachItem => {
            if (eachItem.dishId === dish.dishId) {
              return {
                ...eachItem,
                quantity: eachItem.quantity - 1,
              }
            }

            return eachItem
          })
          .filter(eachItem => eachItem.quantity > 0),
      )
    }
  }

  const renderTabs = () =>
    menuList.map(eachItem => (
      <li
        key={eachItem.menuCategoryId}
        className={`tab-item ${
          activeTabId === eachItem.menuCategoryId ? 'active-tab' : ''
        }`}
      >
        <button
          type="button"
          className="tab-button"
          onClick={() => setActiveTabId(eachItem.menuCategoryId)}
        >
          {eachItem.menuCategory}
        </button>
      </li>
    ))

  const activeCategory = menuList.find(
    eachItem => eachItem.menuCategoryId === activeTabId,
  )

  const renderDishes = () => {
    if (!activeCategory) {
      return null
    }

    return (
      <ul className="dishes-list">
        {activeCategory.categoryDishes.map(eachDish => (
          <DishItem
            key={eachDish.dishId}
            dishDetails={eachDish}
            cartItems={cartItems}
            addItemToCart={addItemToCart}
            removeItemFromCart={removeItemFromCart}
          />
        ))}
      </ul>
    )
  }

  if (isLoading) {
    return (
      <div className="loader-container" data-testid="loader">
        <p>Loading...</p>
      </div>
    )
  }

  return (
    <div>
      <Header cartItems={cartItems} />

      <ul className="tabs-container">{renderTabs()}</ul>

      {renderDishes()}
    </div>
  )
}

export default Home