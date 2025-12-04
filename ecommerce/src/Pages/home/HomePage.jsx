import axios from 'axios'
import { useEffect, useState } from 'react'
import { Header } from '../../components/Header'
import './HomePage.css'
import { Productsgrid } from './ProductsGrid'

export function HomePage({cart}) {

  const [products, setProducts] = useState([]);
  

  useEffect(() => {
    axios.get('/api/products')
      .then((response) => {
        setProducts(response.data)
      });
  }, [])

  return (
    <>
      <title>Ecommerce Project</title>
      <link rel="icon" type="image/svg+xml" href="/images/favicaons/home-favicon.png" />

      <Header cart={cart} />

      <div className="home-page">
        <Productsgrid products={products} />
      </div>
    </>
  )

}