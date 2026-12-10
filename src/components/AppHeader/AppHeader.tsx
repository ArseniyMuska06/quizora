import { useNavigate } from "react-router"

type HeaderType = "catalog" | "back-to-home"

type AppHeaderProps = {
    type: HeaderType
}

export default function AppHeader({type}: AppHeaderProps) {
    const navigate = useNavigate()

    return (
        <>
            {type === "catalog" && <header>
                <div className="content">
                    <p className="quizora-logo">Quizora</p>
                    <div className="header-buttons">
                        <button className="text-button" onClick={() => navigate('/manager')}>Керування тестами</button>
                        <button className="primary-button" onClick={() => navigate('/create')}>Створити</button>
                    </div>
                </div>
            </header>}

            {type === "back-to-home" && <header className="header-row-mode">
                <div className="content">
                    <p className="quizora-logo">Quizora</p>
                    <button className="text-button" onClick={() => navigate('/')}>На головну</button>
                </div>
            </header>}
        </>
    )
}