import type { JSX } from 'react';
import './styles/custom-input.css';
import type React from 'react';

interface CustomInputProps {
    label?: string;
    request?: boolean;
    name: string;
    type?: string;
    placeholder?: string;
    disabled?: boolean;
    value: string;
    maxLength?: number;
    icon?: JSX.Element;
    errorMessage?: string;
    onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export const CustomInput = ({
    label,
    request = false,
    name,
    type = "text",
    placeholder = "************",
    disabled = false,
    value,
    maxLength = 12,
    icon,
    errorMessage,
    onChange,
}: CustomInputProps) => {
    return (
        <div className="custom-input-container">
            {label && (
                <label htmlFor={name}>
                    {label} {request ? "*" : ""}
                </label>
            )}

            <div className={`input-field-wrapper ${errorMessage ? "has-error" : ""}`}>
                {icon && <div className="input-svg-icon">{icon}</div>}

                <input
                    type={type}
                    id={name}
                    name={name}
                    placeholder={placeholder}
                    disabled={disabled}
                    maxLength={maxLength}
                    value={value}
                    onChange={onChange}
                    style={{ paddingLeft: icon ? "36px" : "0px" }}
                    className="custom-input"
                />
            </div>

            {errorMessage && (
                <span className="custom-input-error">{errorMessage}</span>
            )}
        </div>
    );
};