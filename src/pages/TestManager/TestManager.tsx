import { useNavigate } from "react-router"
import { TestStorage, DeleteTest } from "../../utils/TestStorage"
import "./TestManager.css"

function TestManager() {
    const navigate = useNavigate()

    const QuizoraTests = TestStorage()

    return (
        <>
            <header className="header">
                <div className="content">
                    <p className="quizora-logo">Quizora</p>
                    <div className="header-buttons">
                        <button className="text-button" onClick={() => navigate('/')}>На головну</button>
                        <button className="create-test-button" onClick={() => navigate('/create')}>Створити</button>
                    </div>
                </div>
            </header>

            <main className="main">
                <div className="content">
                    <h1 className="home-title">Керування тестами</h1>

                    {QuizoraTests.length === 0 && (
                        <div className="my-tests-empty-state">
                            <h2>Тестів поки немає</h2>
                            <p>Створіть перший тест і додайте запитання з потрібними типами відповідей</p>
                            <button type="button" className="create-test-button" onClick={() => navigate('/create')}>Створіть перший тест</button>
                        </div>
                    )}

                    <div className="tests-list">
                        {QuizoraTests.map((item) => {
                            return <div className="manager-test-preview" key={item.id}>
                                <div className="test-preview">
                                    <p>{item.name}</p>
                                </div>

                                <button type="button" className="delete-test-button" onClick={() => {
                                    const isComfirmed = window.confirm('Чи впевнені ви в тому, що хочете видалити тест?')

                                    if (isComfirmed) {
                                        DeleteTest(item.id)
                                        navigate('/manager')
                                    }
                                }}>Видалити</button>
                            </div>
                        })}
                    </div>
                </div>
            </main>

            <footer className="footer">
                <div className="content">
                    <p>Quizora — створюй тести та перевіряй знання</p>
                    <p>© 2026 Quizora</p>
                </div>
            </footer>
        </>
    )
}

export default TestManager