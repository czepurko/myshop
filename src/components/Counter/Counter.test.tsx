import "@testing-library/jest-dom"
import { render, screen } from "@testing-library/react"
import { Counter } from "./Counter"
import userEvent from "@testing-library/user-event"

test('it should render Counter component correctly', () => {
    render(<Counter />)

    const valorDoContador = screen.getByRole('heading', { level: 1 })
    const increaseButtonElement = screen.getByRole("button", { name: "Aumentar" })
    const decreaseButtonElement = screen.getByRole("button", { name: "Diminuir" })


    expect(valorDoContador).toHaveTextContent("0");
    expect(increaseButtonElement).toBeInTheDocument()
    expect(decreaseButtonElement).toBeInTheDocument()

})

it('should increase counter value when increase button is clicked', () => {
    render(<Counter />)


    // Clicar no botão "Aumentar" para aumentar o valor do contador
    const counterValueElement = screen.getByRole('heading', { level: 1 })

    const increaseButton = screen.getByRole('button', { name: 'Aumentar' })
    userEvent.click(increaseButton)


    expect(counterValueElement).toHaveTextContent("1")

})