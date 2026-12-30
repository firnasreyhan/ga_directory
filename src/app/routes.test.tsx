import { render, screen } from '@testing-library/react'
import { createMemoryRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { expect, it } from 'vitest'
import { routes } from './routes'

it('memuat halaman utama secara lazy pada rute /', async () => {
  render(<RouterProvider router={createMemoryRouter(routes)} />)

  expect(await screen.findByRole('heading', { name: 'GA Directory' })).toBeInTheDocument()
})
