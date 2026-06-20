import './styles/cuatom-loading.css';

export const CuatomLoading = () => {
    return (
        <div className="container-custom-loading">
            <div className="forge-loader-backdrop">
                {/* Contenedor principal que sufrirá el sismo/shake del impacto */}
                <div className="forge-screen-shake">
                    <div className="forge-container">

                        {/* El Martillo con su brazo mecánico */}
                        <div className="forge-hammer-arm">
                            <div className="forge-hammer">
                                <svg viewBox="0 0 24 24" className="hammer-svg">
                                    <path d="M14.25 2.25l7.5 7.5-3 3-1.5-1.5-7.5 7.5-3.75-3.75 7.5-7.5-1.5-1.5 3-3zm-9 14.25l-3 3v2.25h2.25l3-3-2.25-2.25z" />
                                </svg>
                            </div>
                        </div>

                        {/* Onda de choque expansiva del impacto */}
                        <div className="forge-shockwave"></div>

                        {/* El Yunque con fuego interno */}
                        <div className="forge-anvil">
                            <div className="anvil-top">
                                <div className="anvil-hot-core"></div>
                            </div>
                            <div className="anvil-body"></div>
                        </div>

                        {/* Chispas de alta velocidad con estela */}
                        <div className="sparks-blast">
                            <span className="heavy-spark spark-left-1"></span>
                            <span className="heavy-spark spark-left-2"></span>
                            <span className="heavy-spark spark-center"></span>
                            <span className="heavy-spark spark-right-1"></span>
                            <span className="heavy-spark spark-right-2"></span>
                        </div>

                        {/* Texto con efecto incandescente */}
                        <p className="forge-text">
                            <span>FORJANDO</span> HISTORIA
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}
