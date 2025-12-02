import { FC } from "react"
import ".//Button.css"

type ButtonProps = {
  onClick: (event: React.MouseEvent<HTMLButtonElement>) => void
}

export const Button: FC<ButtonProps> = ({ onClick }) => {
  return (
    <button className="toggle-btn" onClick={onClick}>
      Пометять тему
    </button>
  )
}
