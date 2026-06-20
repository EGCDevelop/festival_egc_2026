import './styles/particles-container.css';

interface Props {
    length?: number;
}

export const ParticlesContainer = ({ length = 30 }: Props) => {
    return (
        <div className="particles-container">
            {Array.from({ length: length }).map((_, index: number) => (
                <span key={index} className="particle" />
            ))}
        </div>
    )
}
