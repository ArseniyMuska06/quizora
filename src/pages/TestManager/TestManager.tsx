import { useNavigate } from "react-router"
import { getTests, deleteTest } from "../../utils/TestStorage"
import "./TestManager.css"
import { useState } from "react"
import AppFooter from "../../components/AppFooter/AppFooter"
import AppHeader from "../../components/AppHeader/AppHeader"

function TestManager() {
    const navigate = useNavigate()

    const [QuizoraTests, SetQuizoraTests] = useState(() => getTests())

    return (
        <>
            <AppHeader type="back-to-home" />

            <main>
                <div className="content">
                    <div className="tests-manager-header">
                        <h1 className="tests-manager-title">Керування тестами</h1>
                        <button type="button" className="primary-button creator" onClick={() => navigate('/create')}>Створити тест</button>
                    </div>

                    {QuizoraTests === null && (
                        <p>Сховище тестів пошкоджено</p>
                    )}

                    {QuizoraTests && QuizoraTests.length === 0 && (
                        <div className="tests-status-panel">
                            <h2>Тестів поки немає</h2>
                            <p>Створіть перший тест і додайте запитання з потрібними типами відповідей</p>
                            <button type="button" className="primary-button" onClick={() => navigate('/create')}>Створіть перший тест</button>
                        </div>
                    )}

                    <div className="tests-list">
                        {QuizoraTests && QuizoraTests.map((item) => {
                            return <div className="manager-test-preview" key={item.id}>
                                <div className="test-preview">
                                    <p>{item.name}</p>
                                </div>

                                <button type="button" className="delete-test-button" onClick={() => {
                                    const isConfirmed = window.confirm('Чи впевнені ви в тому, що хочете видалити тест?')

                                    if (isConfirmed) {
                                        const updatedTests = deleteTest(item.id)
                                        SetQuizoraTests(updatedTests)
                                    }
                                }}>Видалити</button>
                            </div>
                        })}
                    </div>
                </div>
            </main>

            <AppFooter />
        </>
    )
}

export default TestManager