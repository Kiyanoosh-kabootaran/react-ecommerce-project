import { it, expect, describe, vi, beforeEach } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, useLocation } from 'react-router'
import { PaymentSummary } from './PaymentSummary'
import axios from 'axios'

vi.mock('axios')

describe('PaymentSummary component', () => {
  let paymentSummary;
  let loadCart;
  let user;

  beforeEach(() => {
    paymentSummary = {
      totalItems: 2,
      productCostCents: 3185,
      shippingCostCents: 0,
      totalCostBeforeTaxCents: 3185,
      taxCents: 319,
      totalCostCents: 3504
    }

    loadCart = vi.fn();
    user = userEvent.setup();
  })

  it('display datas correctly', () => {
    render(
      <MemoryRouter>
        <PaymentSummary loadCart={loadCart} paymentSummary={paymentSummary} />
      </MemoryRouter>
    )

    expect(
      screen.getByText('Items (2):')
    ).toBeInTheDocument();

    expect(
      within(screen.getByTestId('payment-Summary-product-cost')).getByText('$31.85')
    ).toBeInTheDocument();

    expect(
      screen.getByTestId('payment-Summary-shipping-cost')
    ).toHaveTextContent('$0.00')

    expect(
      screen.getByTestId('payment-Summary-total-before-tax')
    ).toHaveTextContent('$31.85')

    expect(
      screen.getByTestId('payment-Summary-tax')
    ).toHaveTextContent('$3.19')

    expect(
      screen.getByTestId('payment-Summary-total')
    ).toHaveTextContent('$35.04')
  })

  it('places an order', async () => {
    function Location() {
      const location = useLocation();
      return (
        <div data-testid="url-path">{location.pathname}</div>
      )
    }
    render(
      <MemoryRouter>
        <PaymentSummary loadCart={loadCart} paymentSummary={paymentSummary} />
        <Location />
      </MemoryRouter>
    )

    const placeOrderButton = screen.getByTestId('place-order-button')

    await user.click(placeOrderButton);
    expect(axios.post).toHaveBeenCalledWith('/api/orders');
    expect(loadCart).toHaveBeenCalled();
    expect(screen.getByTestId('url-path')).toHaveTextContent('/orders');
  })
})