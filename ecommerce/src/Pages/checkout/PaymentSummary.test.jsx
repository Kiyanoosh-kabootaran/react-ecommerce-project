import { it, expect, describe, vi, beforeEach } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { PaymentSummary } from './PaymentSummary'

describe('PaymentSummary component', () => {
  let paymentSummary;
  let loadCart;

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
})