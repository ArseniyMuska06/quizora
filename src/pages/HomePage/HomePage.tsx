import { Link } from "react-router"
import { DefaultTestsCreate, getTests } from "../../utils/TestStorage"
import AppFooter from "../../components/AppFooter/AppFooter"
import "./HomePage.css"
import { useEffect, useState } from "react"
import AppHeader from "../../components/AppHeader/AppHeader"

function HomePage() {
    const [QuizoraTests, SetQuizoraTests] = useState(() => getTests())

    function handleRestoreTests() {
        const isConfirmed = window.confirm("Замінити збережені тести початковими? Ваші власні тести буде видалено")
        
        if (isConfirmed) {
            SetQuizoraTests(DefaultTestsCreate())
        }
    }

    useEffect(() => {
        if (localStorage.getItem("UserStats") === null) {
            localStorage.setItem("UserStats", JSON.stringify([]))
        }
    }, [])

    return (
        <>
            <AppHeader type="catalog" />

            <main>
                <div className="content">
                    <h1 className="home-title">Усі тести</h1>

                    <div className="tests-list">
                        {QuizoraTests === null && (
                            <div className="tests-status-panel">
                                <p>Сховище тестів пошкоджено</p>
                                <button className="primary-button" onClick={() => handleRestoreTests()}>Відновити тести</button>
                            </div>
                        )}

                        {QuizoraTests && QuizoraTests.length === 0 && (
                            <p>Тестів поки немає</p>
                        )}

                        {QuizoraTests && QuizoraTests.map((item) => {
                            return <Link className="test-preview" to={`/${item.id}`} key={item.id}>
                                <p>{item.name}</p>
                            </Link>
                        })}
                    </div>
                </div>
            </main>

            <AppFooter />
        </>
    )
}

export default HomePage