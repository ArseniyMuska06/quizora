import { useParams } from "react-router"
import { getTests } from "../../utils/TestStorage"
import TestInfo from "../../components/TestInfo/TestInfo"
import TestTaking from "../../components/TestTaking/TestTaking"
import { useState } from "react"
import NotFoundPage from "../NotFoundPage/NotFoundPage"

function TestPage() {
    const { testId } = useParams()
    const tests = getTests()

    const [testAction, setTestAction] = useState(false)

    if (tests === null) {
        return <h1>Сховище тестів пошкоджено</h1>
    }

    const test = tests ? tests.find((item) => item.id == testId) : null

    if (!test) {
        return <NotFoundPage />
    }

    return (
        testAction ? <TestTaking test={test} /> : <TestInfo setTestAction={setTestAction} test={test} />
    )
}

export default TestPage