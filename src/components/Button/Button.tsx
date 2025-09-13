import "./Button.scss";

interface ButtonProps {
    choice: string;
    onClick: (choice: string) => void;
}

const Button = ({ choice, onClick }: ButtonProps) => {
  return (
    <button
        className={`choice-btn ${choice.toLocaleLowerCase()}`}
        onClick={() => onClick(choice)}
    >
        <img src={`images/icon-${choice.toLowerCase()}.svg`} alt="" />
    </button>
  )
}

export default Button