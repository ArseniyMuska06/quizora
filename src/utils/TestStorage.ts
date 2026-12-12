import { getUserStats, type StatsType } from "./UserStats"
import { defaultTests } from "./defaultTests"

export type QuestionType = 
| {
    id: number,
    type: "single",
    question: string,
    variants: string[],
    rightAnswer: number | null
}
| {
    id: number,
    type: "multiple",
    question: string,
    variants: string[],
    rightAnswer: number[]
}
| {
    id: number,
    type: "text",
    question: string,
    rightAnswer: string
}

export type TestType = {
    id: string,
    name: string,
    description: string,
    questions: QuestionType[]
}

function IsValidQuestion(question: unknown): question is QuestionType {
    return (
        typeof question === "object" &&
        question !== null &&
        "id" in question &&
        typeof question.id === "number" &&
        "type" in question &&
        "question" in question &&
        typeof question.question === "string" &&
        question.question.trim() !== "" &&
        (
            question.type === "single" && (
                "variants" in question &&
                Array.isArray(question.variants) &&
                question.variants.length >= 2 &&
                question.variants.every(item => typeof item === "string" && item.trim() !== "") &&
                "rightAnswer" in question && 
                typeof question.rightAnswer === "number" &&
                question.variants.some((_, index) => index === question.rightAnswer)
            ) ||
            question.type === "multiple" && (
                "variants" in question &&
                Array.isArray(question.variants) &&
                question.variants.length >= 2 &&
                question.variants.every(item => typeof item === "string" && item.trim() !== "") &&
                "rightAnswer" in question &&
                Array.isArray(question.rightAnswer) &&
                question.rightAnswer.length > 0 &&
                new Set(question.rightAnswer).size === question.rightAnswer.length &&
                question.rightAnswer.every(item => typeof item === "number") &&
                question.rightAnswer.every(item => Array.isArray(question.variants) && question.variants.some((_, index) => index === item))
            ) ||
            question.type === "text" && (
                "rightAnswer" in question &&
                typeof question.rightAnswer === "string" &&
                question.rightAnswer.trim() !== ""
            )
        )
    )
}

function IsTest(test: unknown): test is TestType {
    return (
      typeof test === "object" &&
      test !== null &&
      "id" in test &&
      typeof test.id === "string" &&
      "name" in test &&
      typeof test.name === "string" &&
      "description" in test &&
      typeof test.description === "string" &&
      "questions" in test &&
      Array.isArray(test.questions) &&
      test.questions.length > 0 &&
      test.questions.every(IsValidQuestion)
    )
}

function IsValidStructure(test: unknown): test is TestType[] {
    return (
      Array.isArray(test) && test.every(IsTest)
    )
}

function DefaultTestsCreate(): TestType[] {
    localStorage.setItem("QuizoraTests", JSON.stringify(defaultTests))
    return defaultTests
}

function getTests(): TestType[] | null {
    const tests = localStorage.getItem("QuizoraTests")

    if (tests === null) {
        localStorage.setItem("QuizoraTests", JSON.stringify(defaultTests))
        return defaultTests
    }

    try {
      const parsedTests: unknown = JSON.parse(tests)
      const isValidTests = IsValidStructure(parsedTests)

      if (isValidTests) return parsedTests
      
      return null
    } catch {
      return null
    }
}

function addTest(newTest: TestType) {
    try {
        const QuizoraTests = getTests()

        if (QuizoraTests === null) return false

        const updatedTests: TestType[] = [
            ...QuizoraTests,
            newTest
        ]

        localStorage.setItem("QuizoraTests", JSON.stringify(updatedTests))

        return true
    } catch {
        return false
    }
}

function deleteTest(testId: string): TestType[] | null {
    const QuizoraTests = getTests()

    if (QuizoraTests === null) return null

    const updatedTests: TestType[] = QuizoraTests.filter((item) => {
        return item.id !== testId
    })

    localStorage.setItem("QuizoraTests", JSON.stringify(updatedTests))
    
    const stats = getUserStats()

    if (stats) {
      const updatedStats: StatsType[] = stats.filter((item) => {
        return item.id !== testId
      })

      localStorage.setItem("UserStats", JSON.stringify(updatedStats))
    }

    return updatedTests
}

export { DefaultTestsCreate, getTests, addTest, deleteTest };