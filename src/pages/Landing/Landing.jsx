import React from 'react'
import CarouselEffect from '../../Components/Carousel/CarouselEffect'
import Category from '../../Components/Category/Category'
import Product from '../../Components/Product/Product'
import SharedLayout from '../../Components/SharedLayout/SharedLayout'

const Landing = () => {
  return (
    <SharedLayout>
         <CarouselEffect />
          <Category />
          <Product />
    </SharedLayout>
  )
}

export default Landing