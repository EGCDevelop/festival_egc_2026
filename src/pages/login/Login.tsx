import escudo from '/escudo.png';
import { useEffect, useState } from 'react';
import type { FormEvent } from 'react'
import { useForm } from '../../hooks/useForm';
import { Typewriter } from '../../components/Typewriter';
import { CustomInput } from '../../components/CustomInput';
import './styles/login.css';
import { useAuthStore } from '../../hooks/useAuthStore';
import { CuatomLoading } from '../../components/CuatomLoading';
import { ForgeAlert, type AlertType } from '../../components/ForgeAlert';
import { ParticlesContainer } from '../../components/ParticlesContainer';

interface DataLogin {
    invitationNumber: string;
}

export const Login = () => {
    const { isLoadingAuth, errorAuthMessage, startLogin } = useAuthStore();
    const { formData, onChange } = useForm<DataLogin>({
        invitationNumber: ""
    });

    const [alert, setAlert] = useState<{ type: AlertType; message: string } | null>(null);

    const [errorMessage, setErrorMessage] = useState<string>('');

    const handleInvitationChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
        const value = event.target.value;

        if (value.length <= 12) {
            onChange(event);
        }

        if (value.trim().length === 0) {
            setErrorMessage('El código de invitación es obligatorio.');
        } else if (value.length > 0 && value.length < 4) {
            setErrorMessage('El código es demasiado corto.');
        } else {
            setErrorMessage('');
        }
    };

    const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
        e.preventDefault();

        if (!formData.invitationNumber.trim()) {
            setErrorMessage('Por favor, ingresa un código válido antes de continuar.');
            return;
        }

        startLogin(formData.invitationNumber);
    };

    useEffect(() => {
        if (errorAuthMessage) {
            setAlert({
                message: errorAuthMessage,
                type: 2
            });
        }
    }, [errorAuthMessage]);

    return (
        <>
            {
                isLoadingAuth && <CuatomLoading />
            }
            {alert && (
                <ForgeAlert
                    type={alert.type}
                    message={alert.message}
                    onClose={() => setAlert(null)}
                    autoCloseTime={6000}
                />
            )}
            <div className="container-login-main">
                <ParticlesContainer length={30} />
                <div className="container-login-form-main">
                    <div className="container-wellcome-main">
                        <div className="container-egc-img">
                            <img src={escudo} alt="escudo" />
                        </div>
                        <p><Typewriter text="Banda Enrique Gómez Carrillo" speed={60} /></p>
                        <span><Typewriter text="Forjadores de la historia" speed={80} /></span>
                        <p><Typewriter text="Festival de Bandas Escolares · 2026" speed={50} /></p>
                    </div>

                    <form className='login-form' onSubmit={handleSubmit}>
                        <span>ACCESO PRIVADO</span>
                        <strong>Tu invitación</strong>

                        <div className='input-container'>
                            <CustomInput
                                key='invitationNumber'
                                name='invitationNumber'
                                label='CÓDIGO DE INVITACIÓN'
                                type='text'
                                maxLength={12}
                                placeholder='************'
                                request
                                value={formData.invitationNumber}
                                onChange={handleInvitationChange}
                                errorMessage={errorMessage}
                            />
                        </div>

                        <div className="lines-progress-container">
                            {Array.from({ length: 12 }).map((_, index: number) => (
                                <span
                                    key={index}
                                    className={`progress-line ${index < formData.invitationNumber.length ? 'active' : ''}`}
                                />
                            ))}
                        </div>

                        <button type="submit" className="btn-login-submit">
                            INGRESAR
                        </button>
                        <p>BANDA EGC - 2026</p>
                    </form>
                </div>
            </div>
        </>
    );
}
