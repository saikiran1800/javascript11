import { screen } from "@testing-library/dom"
import Counter from "./Counter"

test('initial count', () => {
  render(<Counter />)
  const countElement = screen.getByText(/count:/i)
  expect(countElement).toHaveTextContent('Count: 0')
})
