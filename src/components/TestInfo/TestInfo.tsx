import type { TestType } from "../../utils/TestStorage"
import { getUserStats } from "../../utils/UserStats"
import AppFooter from "../AppFooter/AppFooter"
import "./TestInfo.css"
import { useState } from "react"
import AppHeader from "../AppHeader/AppHeader"

type TestInfoProps = {
    test: TestType
    setTestAction: (value: boolean) => void
}

function TestInfo({setTestAction, test} : TestInfoProps) {
    const [stats, setStats] = useState(() => getUserStats())

    function handleResetStats() {
        const isConfirmed = window.confirm("Скинути статистику всіх тестів? Попередні результати буде видалено")

        if (isConfirmed) {
            localStorage.setItem("UserStats", JSON.stringify([]))
            setStats([])
        }
    }

    const testStats = stats && stats.find((item) => {return item.id === test.id})

    return (
        <>
            <AppHeader type="back-to-home" />

            <main>
                <div className="content">
                    <div className="test-info">
                        <div className="test-info-header">
                            <p className="test-question-count">запитань {test.questions.length}</p>
                            <h1>{test.name}</h1>
                            <p className="test-info-desc">{test.description}</p>
                        </div>

                        {(stats === null) && <div className="stats-status-panel">
                            <p>Статистика пошкоджена</p>
                            <button className="text-button purple" onClick={() => handleResetStats()}>Скинути статистику</button>
                        </div>}

                        {stats && <div className="test-stats">
                            <div className="last-result">
                                <p className="text">Останній результат</p>
                                <p className="number">{testStats ? testStats.lastResult : 0}%</p>
                            </div>
                            <div className="best-result">
                                <p className="text">Найкращий результат</p>
                                <p className="number">{testStats ? testStats.bestResult : 0}%</p>
                            </div>
                        </div>}

                        <div className="test-info-footer">
                            <button className="start-test-button" onClick={() => setTestAction(true)}>Розпочати</button>
                        </div>
                    </div>
                </div>
            </main>

            <AppFooter/>
        </>
    )
}

export default TestInfo