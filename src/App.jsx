import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import AppLayout from './Layout/AppLayout'
import ErrorPage from './Components/ErrorPage'
import Home from './Pages/Home'
import Platform from './Pages/Platform'
import Solutions from './Pages/Solutions'
import Developers from './Pages/Developers'
import Company from './Pages/Company'
import Connect from './Pages/ReachUs'
import GigPlatforms from './Pages/Gig'
import Marketplaces from './Pages/MarketPlace'
import Creators from './Pages/Creator'
import Enterprise from './Pages/Enterprise'
import LegalPage from './Pages/Legal'

const App = () => {

  const router=createBrowserRouter([
    {
      path:"/",
      element:<AppLayout/>,
      errorElement:<ErrorPage/>,
      children:[
        {
          path:"/",
          element:<Home/>
        },
        {
          path:"/platform",
          element:<Platform/>
        },
        {
          path:"/solutions",
          element:<Solutions/>
        },
        {
          path:"/developers",
          element:<Developers/>
        },
        {
          path:"/company",
          element:<Company/>
        },
        {
          path:"/contact",
          element:<Connect/>
        },
        {
          path:"/gig",
          element:<GigPlatforms/>
        },
        {
          path:"/marketplaces",
          element:<Marketplaces/>
        },
        {
          path:"/creators",
          element:<Creators/>
        },
        {
          path:"/enterprise",
          element:<Enterprise/>
        },
        {
          path:"/legal",
          element:<LegalPage/>
        },
      ]
    }
  ])
  
  return (
    <div>
      <RouterProvider router={router}></RouterProvider>
    </div>
  )
}

export default App