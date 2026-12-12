import { lazy, Suspense } from 'react'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import Layout from './Layout'

const ReduxA = lazy(() => import('./ReduxA'))
const Zustan = lazy(() => import('./Zustan'))
const Jotai = lazy(() => import('./Jotai'))

const App = () => {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      children: [
        {
          index: true,
          element: <ReduxA />
        },
        {
          path: 'Zustan',
          element: <Zustan />
        },
        {
          path: 'Jotai',
          element: <Jotai />
        }
      ]
    },
    {
      path: '*',
      element: <div>NOT FOUND</div>
    }
  ])

  return (
    <Suspense fallback={<h1 className="mt-72 text-center text-3xl">Loading Page...</h1>}>
      <RouterProvider router={router} />
    </Suspense>
  )
}

export default App