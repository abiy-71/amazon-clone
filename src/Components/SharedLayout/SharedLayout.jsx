import React from 'react'
import Header from '../Header/Header'

const SharedLayout = ({children}) => {
  return (
    <div>
        <Header />
        {children}
    </div>
  )
}

export default SharedLayout