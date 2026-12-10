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
      Array.isArray(test.questions)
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
    const QuizoraTests = getTests()

    if (QuizoraTests) {
      const updatedTests: TestType[] = [
          ...QuizoraTests,
          newTest
      ]

      localStorage.setItem("QuizoraTests", JSON.stringify(updatedTests))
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