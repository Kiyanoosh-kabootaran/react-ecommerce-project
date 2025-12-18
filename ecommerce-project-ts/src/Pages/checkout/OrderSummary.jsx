import { DeliveryOptions } from "./DeliveryOptions"
import { CartItemDetails } from "./CartItemDetails"
import { DeliveryDate } from "./DeliveryDate"

export function OrderSummary({ deliveryOptions, cart, loadCart }) {
  return (
    <div className="order-summary">
      {deliveryOptions.length > 0 && cart.map((cartItem) => {
        const selectedDeliverOption = deliveryOptions.find((deliveryOption) => {
          return cartItem.deliveryOptionId === deliveryOption.id
        })
        return (
          <div className="cart-item-container" key={cartItem.productId}>
            <DeliveryDate selectedDeliverOption ={selectedDeliverOption} />

            <div className="cart-item-details-grid">
              <img className="product-image"
                src={cartItem.product.image} />

              <CartItemDetails cartItem = {cartItem} loadCart={loadCart} />

              <DeliveryOptions cartItem={cartItem} deliveryOptions={deliveryOptions} loadCart={loadCart} />
            </div>
          </div>
        )
      })
      }

    </div>
  )
}