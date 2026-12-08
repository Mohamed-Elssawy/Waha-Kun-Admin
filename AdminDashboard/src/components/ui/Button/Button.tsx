
import './Button.css'

interface ButtonProps {
    children: React.ReactNode;
    onClick?: () => void;
    type?: 'button' | 'submit' | 'reset';
    disabled?: boolean;
    variant?: 'primary' | 'secondary';
    fullWidth?: boolean;
}

function Button({
    children,
    onClick,
    type = 'button',
    disabled = false,
    variant = 'primary',
    fullWidth = false
}: ButtonProps) {
    return (
        <button
            className={`btn btn-${variant} ${fullWidth ? 'btn-full' : ''}`}
            onClick={onClick}
            type={type}
            disabled={disabled}
        >
            {children}
        </button>
    )
}

export default Button;
