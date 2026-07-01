import escudo from '/escudo.png';
import { ParticlesContainer } from '../../components/ParticlesContainer';
import { useAuthStore } from '../../hooks/useAuthStore';
import { useEffect, useState } from 'react';
import { CustomTextarea } from '../../components/CustomTextarea';
import { useForm } from '../../hooks/useForm';
import { CustomInput } from '../../components/CustomInput';
import type { IInvitation } from '../../interface/IInvitation';
import { useInvitationStore } from '../../hooks/useInvitationStore';
import { ForgingSequence } from '../../components/ForgingSequence';
import './styles/invitation-page.css';
import { useNavigate } from 'react-router-dom';

export const InvitationPage = () => {
  const { user, startLogout } = useAuthStore();
  const {
    errorMessageInvitationSlice,
    invitationCreated,
    AcceptInvitation,
    RejectInvitation
  } = useInvitationStore();
  // 1 - inicio | 2 - rechazado
  const [step, setStep] = useState<number>(1);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [showForging, setShowForging] = useState<boolean>(false);
  const [isRejectionFlow, setIsRejectionFlow] = useState<boolean>(false);

  const { formData, setFormData, onChange, onTextAreaChange } = useForm<IInvitation>({
    festivalId: 0,
    festivalAccept: 1,
    cancelDetail: '',
    establishmentName: '',
    establishmentDirectorName: '',
    establishmentEmail: '',
    establishmentPhoneNumber: '',
    bandStyle: '',
    bandNumberMembers: 1,
    nameCommanderGeneral: '',
    nameSubComanderGeneral: '',
    nameGeneralInstructor: '',
    phoneNumberGeneralInstructor: '',
    emailGeneralInstructor: '',
    historicalOverview: ""
  });

  const handleCancelDetail = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.cancelDetail.trim()) {
      newErrors.cancelDetail = "Debes ingresar un motivo";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    const updatedFormData = {
      ...formData,
      festivalAccept: 0
    };

    setFormData(updatedFormData);
    setIsRejectionFlow(true);
    setShowForging(true);

    const session = sessionStorage.getItem("egc-festival");
    if (session) {
      const sessionData = JSON.parse(session);
      sessionData.gestFestivalActive = 0; // Cambiamos el valor a 0
      sessionStorage.setItem("egc-festival", JSON.stringify(sessionData)); // Guardamos el JSON actualizado
    }

    RejectInvitation(updatedFormData);
  }

  const handleNextStepBand = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.establishmentName.trim()) {
      newErrors.establishmentName = "Ingresar el nombre del establecimiento";
    }

    if (!formData.establishmentDirectorName.trim()) {
      newErrors.establishmentDirectorName = "Ingresar el nombre del director";
    }

    if (!formData.establishmentEmail.trim()) {
      newErrors.establishmentEmail = "Ingresar correo del establecimiento";
    }

    if (!formData.establishmentPhoneNumber.trim()) {
      newErrors.establishmentPhoneNumber = "Ingresar el número del establecimiento";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setStep(4);
  }

  const handleNextLeadershipForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.bandStyle.trim()) {
      newErrors.bandStyle = "Ingresar el estilo de banda";
    }

    if (formData.bandNumberMembers < 1) {
      newErrors.bandNumberMembers = "Ingresar un número correcto";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setStep(5);
  }

  const handleNextInstructorForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.nameCommanderGeneral.trim()) {
      newErrors.nameCommanderGeneral = "Ingresar el nombre del comandante general";
    }

    if (!formData.nameSubComanderGeneral.trim()) {
      newErrors.nameSubComanderGeneral = "Ingresar el nombre del sub comandante general";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setStep(6);
  }

  const handleNextHistoryForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.nameGeneralInstructor.trim()) {
      newErrors.nameGeneralInstructor = "Ingresar el nombre del instructor general";
    }

    if (!formData.phoneNumberGeneralInstructor.trim()) {
      newErrors.phoneNumberGeneralInstructor = "Ingresar el número del instructor general";
    }

    if (!formData.emailGeneralInstructor.trim()) {
      newErrors.emailGeneralInstructor = "Ingresar el correo del instructor general";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setStep(7);
  }

  const handleSendConfirmation = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.historicalOverview.trim()) {
      newErrors.historicalOverview = "Debes ingresar una reseña hitórica de la banda";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setIsRejectionFlow(false);
    setShowForging(true);

    AcceptInvitation(formData);
  }

  const navigate = useNavigate();

  const handleForgingComplete = () => {
    setShowForging(false);
    if (invitationCreated) {
      //sessionStorage.removeItem("egc-festival");
      startLogout();
      //window.location.href = "/";
      navigate("/");
    } else if (errorMessageInvitationSlice) {
      window.alert(`No se pudo completar el guardado: ${errorMessageInvitationSlice}`);
    }
  };

  useEffect(() => {
    if (step === 1) {
      setFormData({
        festivalId: user!.festivalId,
        festivalAccept: 1,
        cancelDetail: "",
        establishmentName: '',
        establishmentDirectorName: '',
        establishmentEmail: '',
        establishmentPhoneNumber: '',
        bandStyle: '',
        bandNumberMembers: 0,
        nameCommanderGeneral: '',
        nameSubComanderGeneral: '',
        nameGeneralInstructor: '',
        phoneNumberGeneralInstructor: '',
        emailGeneralInstructor: '',
        historicalOverview: ""
      });

      setErrors({});
    }
  }, [step]);

  return (
    <>
      <div className='container-invitation-main-form'>
        <ParticlesContainer length={50} />
        {
          showForging ?

            <ForgingSequence
              bandName={user?.gestBandName ?? ""}
              festivalDate={user?.festivalDate ?? ""}
              festivalStartTime={user?.festivalStartTime ?? ""}
              onComplete={handleForgingComplete}
              isRejection={isRejectionFlow}
            />
            :
            (
              step === 1
                ? <div className="container-wellcome-band-name">
                  <img src={escudo} alt="escudo_egc" />
                  <p>BIENVENIDO</p>
                  <strong>{user?.gestBandName}</strong>
                  <p>
                    Has sido invitado a formar parte del <b>Festival de Bandas Escolares 2026 </b>
                    organizado por la Banda EGC. Forjemos juntos esta historia.
                  </p>
                  <div className='container-wellcome-band-buttons'>
                    <button onClick={() => setStep(2)}>RECHAZAR</button>
                    <button onClick={() => setStep(3)}>ACEPTAR</button>
                  </div>
                </div>
                : step === 2
                  ? <form key={step} className='form-cancel-guest'>
                    <p>DESPEDIDA</p>
                    <strong>Lamentamos que no puedas participar</strong>
                    <p>Tu historia sigue siendo importante para nosotros</p>
                    <div className='container-input-form-cancel-guest'>
                      <CustomTextarea
                        key='cancelDetail'
                        name='cancelDetail'
                        label='¿Cuál es la razón?'
                        request
                        placeholder='Puedes compartirnos el motivo de tu decisión...'
                        value={formData.cancelDetail}
                        onChange={onTextAreaChange}
                        errorMessage={errors.cancelDetail}
                      />
                    </div>
                    <div className='container-wellcome-band-buttons'>
                      <button type='button' onClick={() => setStep(1)}>CANCELAR</button>
                      <button type='button' onClick={handleCancelDetail}>ENVIAR</button>
                    </div>
                  </form>
                  : step === 3
                    ? <form key={step} className='form-accept-guest'>
                      <p>{user?.gestBandName}</p>
                      <strong>Forja tu participación</strong>

                      <div className='container-main-accept-form'>
                        <p>Información del establecimiento</p>

                        <div className='container-input-accept-form'>
                          <div className='input-container'>
                            <CustomInput
                              key='establishmentName'
                              name='establishmentName'
                              label='Nombre del establecimiento'
                              placeholder=''
                              request
                              maxLength={1000}
                              value={formData.establishmentName}
                              onChange={onChange}
                              errorMessage={errors.establishmentName}
                            />
                          </div>
                          <div className='input-container'>
                            <CustomInput
                              key='establishmentDirectorName'
                              name='establishmentDirectorName'
                              label='Nombre del director'
                              placeholder=''
                              request
                              maxLength={100}
                              value={formData.establishmentDirectorName}
                              onChange={onChange}
                              errorMessage={errors.establishmentDirectorName}
                            />
                          </div>
                          <div className='input-container'>
                            <CustomInput
                              key='establishmentEmail'
                              name='establishmentEmail'
                              label='Correo electrónico'
                              placeholder=''
                              request
                              maxLength={500}
                              value={formData.establishmentEmail}
                              onChange={onChange}
                              errorMessage={errors.establishmentEmail}
                            />
                          </div>
                          <div className='input-container'>
                            <CustomInput
                              key='establishmentPhoneNumber'
                              name='establishmentPhoneNumber'
                              label='Número del establecimiento'
                              placeholder=''
                              request
                              maxLength={500}
                              value={formData.establishmentPhoneNumber}
                              onChange={onChange}
                              errorMessage={errors.establishmentPhoneNumber}
                            />
                          </div>
                        </div>

                        <div className='container-wellcome-band-buttons'>
                          <button type='button' onClick={() => setStep(1)}>CANCELAR</button>
                          <button type='button' onClick={handleNextStepBand}>CONTINUAR</button>
                        </div>
                      </div>
                    </form>
                    : step === 4
                      ? <form key={step} className='form-accept-guest'>
                        <p>{user?.gestBandName}</p>
                        <strong>Forja tu participación</strong>

                        <div className='container-main-accept-form'>
                          <p>Información de banda</p>

                          <div className='container-input-accept-form'>
                            <div className='input-container'>
                              <CustomInput
                                key='bandStyle'
                                name='bandStyle'
                                label='Estilo de banda'
                                placeholder='Tradicional, Marcial, Latina, etc'
                                request
                                maxLength={1000}
                                value={formData.bandStyle}
                                onChange={onChange}
                                errorMessage={errors.bandStyle}
                              />
                            </div>
                            <div className='input-container'>
                              <CustomInput
                                key='bandNumberMembers'
                                name='bandNumberMembers'
                                label='Cantidad de integrantes'
                                type='number'
                                placeholder='0'
                                request
                                value={formData.bandNumberMembers.toString()}
                                onChange={onChange}
                                errorMessage={errors.bandNumberMembers}
                              />
                            </div>
                          </div>

                          <div className='container-wellcome-band-buttons'>
                            <button type='button' onClick={() => setStep(3)}>ANTERIOR</button>
                            <button type='button' onClick={handleNextLeadershipForm}>CONTINUAR</button>
                          </div>
                        </div>
                      </form>
                      : step === 5
                        ? <form key={step} className='form-accept-guest'>
                          <p>{user?.gestBandName}</p>
                          <strong>Forja tu participación</strong>

                          <div className='container-main-accept-form'>
                            <p>Información de banda</p>

                            <div className='container-input-accept-form'>
                              <div className='input-container'>
                                <CustomInput
                                  key='nameCommanderGeneral'
                                  name='nameCommanderGeneral'
                                  label='Comandante General'
                                  placeholder=''
                                  request
                                  maxLength={1000}
                                  value={formData.nameCommanderGeneral}
                                  onChange={onChange}
                                  errorMessage={errors.nameCommanderGeneral}
                                />
                              </div>
                              <div className='input-container'>
                                <CustomInput
                                  key='nameSubComanderGeneral'
                                  name='nameSubComanderGeneral'
                                  label='Sub Comandante General'
                                  type='text'
                                  maxLength={100}
                                  placeholder=''
                                  request
                                  value={formData.nameSubComanderGeneral}
                                  onChange={onChange}
                                  errorMessage={errors.nameSubComanderGeneral}
                                />
                              </div>
                            </div>

                            <div className='container-wellcome-band-buttons'>
                              <button type='button' onClick={() => setStep(4)}>ANTERIOR</button>
                              <button type='button' onClick={handleNextInstructorForm}>CONTINUAR</button>
                            </div>
                          </div>
                        </form>
                        : step === 6
                          ? <form key={step} className='form-accept-guest'>
                            <p>{user?.gestBandName}</p>
                            <strong>Forja tu participación</strong>

                            <div className='container-main-accept-form'>
                              <p>Instructor</p>

                              <div className='container-input-accept-form'>
                                <div className='input-container'>
                                  <CustomInput
                                    key='nameGeneralInstructor'
                                    name='nameGeneralInstructor'
                                    label='NOMBRE DEL INSTRUCTOR GENERAL'
                                    placeholder=''
                                    request
                                    maxLength={1000}
                                    value={formData.nameGeneralInstructor}
                                    onChange={onChange}
                                    errorMessage={errors.nameGeneralInstructor}
                                  />
                                </div>
                                <div className='input-container'>
                                  <CustomInput
                                    key='phoneNumberGeneralInstructor'
                                    name='phoneNumberGeneralInstructor'
                                    label='NÚMERO DEL INSTRUCTOR GENERAL'
                                    type='text'
                                    placeholder=''
                                    request
                                    value={formData.phoneNumberGeneralInstructor}
                                    onChange={onChange}
                                    errorMessage={errors.phoneNumberGeneralInstructor}
                                  />
                                </div>
                              </div>

                              <div className='container-input-accept-form'>
                                <div className='input-container'>
                                  <CustomInput
                                    key='emailGeneralInstructor'
                                    name='emailGeneralInstructor'
                                    label='CORREO DEL INSTRUCTOR'
                                    placeholder=''
                                    request
                                    maxLength={1000}
                                    value={formData.emailGeneralInstructor}
                                    onChange={onChange}
                                    errorMessage={errors.emailGeneralInstructor}
                                  />
                                </div>
                              </div>

                              <div className='container-wellcome-band-buttons'>
                                <button type='button' onClick={() => setStep(5)}>ANTERIOR</button>
                                <button type='button' onClick={handleNextHistoryForm}>CONTINUAR</button>
                              </div>
                            </div>
                          </form>
                          : step === 7
                            ? <form key={step} className='form-accept-guest'>
                              <p>{user?.gestBandName}</p>
                              <strong>Forja tu participación</strong>

                              <div className='container-main-accept-form'>
                                <p>RESEÑA HISTÓRICA</p>
                                <div style={{ padding: '1rem', display: 'flex', width: '100%' }}>
                                  <CustomTextarea
                                    key='historicalOverview'
                                    name='historicalOverview'
                                    label='Reseña histórica'
                                    request
                                    placeholder='Cuéntanos la historia de la banda...'
                                    value={formData.historicalOverview}
                                    onChange={onTextAreaChange}
                                    errorMessage={errors.historicalOverview}
                                  />
                                </div>

                                <div className='container-wellcome-band-buttons'>
                                  <button type='button' onClick={() => setStep(6)}>ANTERIOR</button>
                                  <button type='button' onClick={handleSendConfirmation}>FORJAR Y ENVIAR</button>
                                </div>
                              </div>
                            </form>
                            : <></>
            )
        }
      </div>
    </>
  )
}
