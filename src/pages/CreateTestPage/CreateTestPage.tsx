import { useState } from "react"
import { useNavigate } from "react-router"
import { TestStorage, AddTest } from "../../utils/TestStorage"
import type { TestType } from "../../utils/TestStorage"
import './CreateTestPage.css'

function generateId(): string {
    const tests = TestStorage()
    const newId = Math.random().toString(36).slice(2, 8);

    const isSameId = tests.some(test => test.id === newId)

    if (isSameId) {
        return generateId()
    } else {
        return newId
    }
}

function CreateTestPage() {
    const navigate = useNavigate()

    const [creatingErrorText, setCreatingErrorText] = useState("")
    const [newTest, setNewTest] = useState<TestType>({
        id: generateId(),
        name: "",
        description: "",
        questions: [
            {
                id: 1,
                type: "single",
                question: "",
                variants: ["", ""],
                rightAnswer: null
            }
        ]
    })

    return (
        <>
            <header className="header row-mode">
                <div className="content">
                    <p className="quizora-logo">Quizora</p>
                    <button className="text-button" onClick={() => navigate('/')}>На головну</button>
                </div>
            </header>

            <main className="main">
                <div className="content">
                    <div className="test-creator-header">
                        <h1>Створити тест</h1>
                        <p>Додайте основну інформацію та запитання з правильними відповідями</p>
                    </div>
                    
                    <form className="test-creator-form" onSubmit={e => {
                        e.preventDefault()

                        const isFilledTestInfo = (newTest.name.trim() === "" || 
                        newTest.description.trim() === "") ? false : true

                        const isFilledQuestion = newTest.questions.every((item) => {
                            if (item.question.trim() === "") return false

                            return true
                        })

                        const isFilledVariantName = newTest.questions.every((item) => {
                            const isFilled = (item.type === "single" || item.type === "multiple") && item.variants.every((subItem) => {
                                if (subItem.trim() === "") return false

                                return true
                            })

                            if ((item.type === "single" || item.type === "multiple") &&
                                !isFilled) return false

                            return true
                        })

                        const isFilledRightAnswer = newTest.questions.every((item) => {
                            if ((item.type === "single" && item.rightAnswer === null) || 
                                (item.type === "multiple" && item.rightAnswer.length === 0) ||
                                (item.type === "text" && item.rightAnswer.trim() === "")) return false

                            return true
                        })

                        if (!isFilledTestInfo) {
                            setCreatingErrorText("Не введено назву/опис тесту")
                            return
                        }

                        if (!isFilledQuestion) {
                            setCreatingErrorText("Не введено назву для, як мінімум, одного запитання")
                            return
                        }

                        if (!isFilledVariantName) {
                            setCreatingErrorText("Не введено назву для, як мінімум, одного варіанта відповіді")
                            return
                        }

                        if (!isFilledRightAnswer) {
                            setCreatingErrorText("Не вказано/введено правильну відповідь для, як мінімум, одного питання")
                            return
                        }

                        if (isFilledTestInfo &&
                            isFilledQuestion &&
                            isFilledVariantName &&
                            isFilledRightAnswer
                        ) {
                            const isComfirmed = window.confirm("Чи впевнені ви в тому, що хочете створити тест?")

                            setCreatingErrorText("")

                            if (isComfirmed) {
                                const preparedNewTest: TestType = {
                                    ...newTest,
                                    questions: newTest.questions.map((item) => {
                                        if (item.type === "text") return {
                                            ...item,
                                            rightAnswer: item.rightAnswer.trim()
                                        }

                                        return item
                                    })
                                }

                                AddTest(preparedNewTest)
                                navigate('/')
                            }
                        }
                    }}>
                        <div className="test-editor-fieldset">
                            <p className="label">Основна інформація</p>

                            <div className="form-field">
                                <p>Назва тесту</p>
                                <input placeholder="Наприклад, Основи веброзробки" required type="text" onChange={e => {
                                    const name = e.target.value

                                    setNewTest((prev) => ({
                                        ...prev, name
                                    }))
                                }} />
                            </div>

                            <div className="form-field">
                                <p>Опис</p>
                                <textarea placeholder="Коротко опишіть, які знання перевіряє тест" required onChange={e => {
                                    const description = e.target.value

                                    setNewTest((prev) => ({
                                        ...prev, description
                                    }))
                                }} />
                            </div>
                        </div>

                        {newTest.questions.map((ques, index) => {
                            return (
                                <>
                                    {(ques.type === "single") && (
                                        <div className="test-editor-fieldset">
                                            <div className="test-question-header">
                                                <p className="label">Запитання {index + 1}</p>
                                                <button onClick={() => {
                                                    setNewTest((prev) => ({
                                                        ...prev,
                                                        questions: prev.questions.filter((item) => {
                                                            return item.id !== ques.id
                                                        }).map((item) => {
                                                            if (item.id > ques.id) return {
                                                                ...item,
                                                                id: item.id - 1
                                                            }

                                                            return item
                                                        })
                                                    }))
                                                }} style={(newTest.questions.length <= 1) ? { display: "none" } : { display: "block" }} type="button">Видалити запитання</button>
                                            </div>

                                            <div className="form-field">
                                                <p>Текст запитання</p>
                                                <input placeholder="Введіть запитання" required type="text" onChange={e => {
                                                    const question = e.target.value

                                                    setNewTest((prev) => ({
                                                        ...prev,
                                                        questions: prev.questions.map((item, subIndex) => {
                                                            if (subIndex === index) return {
                                                                ...item, question
                                                            }

                                                            return item
                                                        })
                                                    }))
                                                }} value={ques.question} />
                                            </div>

                                            <div className="form-field">
                                                <p>Тип відповіді</p>
                                                <select value={ques.type} onChange={e => {
                                                    const type = e.target.value

                                                    if (type === "single") {
                                                        setNewTest((prev) => ({
                                                            ...prev,
                                                            questions: prev.questions.map((item, subItem) => {
                                                                if (subItem === index) return {
                                                                    ...item,
                                                                    type: "single",
                                                                    variants: ["", ""],
                                                                    rightAnswer: null
                                                                }

                                                                return item
                                                            })
                                                        }))
                                                    }

                                                    if (type === "multiple") {
                                                        setNewTest((prev) => ({
                                                            ...prev,
                                                            questions: prev.questions.map((item, subItem) => {
                                                                if (subItem === index) return {
                                                                    ...item,
                                                                    type: "multiple",
                                                                    variants: ["", ""],
                                                                    rightAnswer: []
                                                                }

                                                                return item
                                                            })
                                                        }))
                                                    }

                                                    if (type === "text") {
                                                        setNewTest((prev) => ({
                                                            ...prev,
                                                            questions: prev.questions.map((item, subItem) => {
                                                                if (subItem === index) return {
                                                                    id: item.id,
                                                                    type: "text",
                                                                    question: item.question,
                                                                    rightAnswer: ""
                                                                }

                                                                return item
                                                            })
                                                        }))
                                                    }
                                                }}>
                                                    <option value="single">Одна відповідь</option>
                                                    <option value="multiple">Кілька відповідей</option>
                                                    <option value="text">Текстова відповідь</option>
                                                </select>
                                            </div>

                                            <div className="form-field">
                                                <div className="answer-options-header">
                                                    <p>Варіанти відповіді</p>
                                                    <p className="field-hint">Позначте правильні</p>
                                                </div>

                                                {(ques.variants.map((variant, varIndex) => {
                                                    return <div className="answer-option-row" key={varIndex}>
                                                        <input onChange={() => {
                                                            setNewTest((prev) => ({
                                                                ...prev,
                                                                questions: prev.questions.map((quesItem, quesIndex) => {
                                                                    if ((quesIndex === index) && quesItem.type === "single") return {
                                                                        ...quesItem,
                                                                        rightAnswer: varIndex
                                                                    }

                                                                    return quesItem
                                                                })
                                                            }))
                                                        }} type="radio" checked={ques.rightAnswer === varIndex} id={`correct-${ques.id}-${varIndex}`} name={`correct-${ques.id}`}/>
                                                        
                                                        <input onChange={e => {
                                                            const value = e.target.value

                                                            setNewTest((prev) => ({
                                                                ...prev,
                                                                questions: prev.questions.map((quesItem, quesIndex) => {
                                                                    if ((quesIndex === index) && quesItem.type !== "text") return {
                                                                        ...quesItem,
                                                                        variants: quesItem.variants.map((subVariant, subVarIndex) => {
                                                                            if (subVarIndex === varIndex) return value

                                                                            return subVariant
                                                                        })
                                                                    }

                                                                    return quesItem
                                                                })
                                                            }))
                                                        }} placeholder={`Варіант ${varIndex + 1}`} required value={variant} type="text" />
                                                        
                                                        <button type="button" onClick={() => {
                                                            setNewTest((prev) => ({
                                                                ...prev,
                                                                questions: prev.questions.map((quesItem, quesIndex) => {
                                                                    if ((quesIndex === index) && quesItem.type === "single") return {
                                                                        ...quesItem,
                                                                        rightAnswer: ((quesItem.rightAnswer === null) || (quesItem.rightAnswer === varIndex) ? null : (quesItem.rightAnswer > varIndex) ? (quesItem.rightAnswer - 1) : quesItem.rightAnswer),
                                                                        variants: quesItem.variants.filter((_, subVarIndex) => {
                                                                            return subVarIndex !== varIndex
                                                                        })
                                                                    }

                                                                    return quesItem
                                                                })
                                                            }))
                                                        }} className="remove-variant-button" style={(ques.variants.length <= 2) ? {display: "none"} : {display: "block"}}>
                                                            <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                                                                <path
                                                                    d="M6 6L18 18M18 6L6 18"
                                                                    stroke="currentColor"
                                                                    strokeWidth="2"
                                                                    strokeLinecap="round"
                                                                />
                                                            </svg>
                                                        </button>
                                                    </div>
                                                }))}

                                                <button className="text-button purple" type="button" onClick={() => {
                                                    setNewTest((prev) => ({
                                                        ...prev,
                                                        questions: prev.questions.map((quesItem, quesIndex) => {
                                                            if ((quesIndex === index) && quesItem.type === "single") {
                                                                return {
                                                                    ...quesItem,
                                                                    variants: [...quesItem.variants, ""]
                                                                }
                                                            }

                                                            return quesItem
                                                        })
                                                    }))
                                                }}>+ Додати варіант</button>
                                            </div>
                                        </div>
                                    )}

                                    {(ques.type === "multiple") && (
                                        <div className="test-editor-fieldset">
                                            <div className="test-question-header">
                                                <p className="label">Запитання {index + 1}</p>
                                                <button onClick={() => {
                                                    setNewTest((prev) => ({
                                                        ...prev,
                                                        questions: prev.questions.filter((item) => {
                                                            return item.id !== ques.id
                                                        }).map((item) => {
                                                            if (item.id > ques.id) return {
                                                                ...item,
                                                                id: item.id - 1
                                                            }

                                                            return item
                                                        })
                                                    }))
                                                }} style={(newTest.questions.length <= 1) ? { display: "none" } : { display: "block" }} type="button">Видалити запитання</button>
                                            </div>

                                            <div className="form-field">
                                                <p>Текст запитання</p>
                                                <input placeholder="Введіть запитання" required type="text" onChange={e => {
                                                    const question = e.target.value

                                                    setNewTest((prev) => ({
                                                        ...prev,
                                                        questions: prev.questions.map((item, subIndex) => {
                                                            if (subIndex === index) return {
                                                                ...item, question
                                                            }

                                                            return item
                                                        })
                                                    }))
                                                }} value={ques.question} />
                                            </div>

                                            <div className="form-field">
                                                <p>Тип відповіді</p>
                                                <select value={ques.type} onChange={e => {
                                                    const type = e.target.value

                                                    if (type === "single") {
                                                        setNewTest((prev) => ({
                                                            ...prev,
                                                            questions: prev.questions.map((item, subItem) => {
                                                                if (subItem === index) return {
                                                                    ...item,
                                                                    type: "single",
                                                                    variants: ["", ""],
                                                                    rightAnswer: null
                                                                }

                                                                return item
                                                            })
                                                        }))
                                                    }

                                                    if (type === "multiple") {
                                                        setNewTest((prev) => ({
                                                            ...prev,
                                                            questions: prev.questions.map((item, subItem) => {
                                                                if (subItem === index) return {
                                                                    ...item,
                                                                    type: "multiple",
                                                                    variants: ["", ""],
                                                                    rightAnswer: []
                                                                }

                                                                return item
                                                            })
                                                        }))
                                                    }

                                                    if (type === "text") {
                                                        setNewTest((prev) => ({
                                                            ...prev,
                                                            questions: prev.questions.map((item, subItem) => {
                                                                if (subItem === index) return {
                                                                    id: item.id,
                                                                    type: "text",
                                                                    question: item.question,
                                                                    rightAnswer: ""
                                                                }

                                                                return item
                                                            })
                                                        }))
                                                    }
                                                }}>
                                                    <option value="single">Одна відповідь</option>
                                                    <option value="multiple">Кілька відповідей</option>
                                                    <option value="text">Текстова відповідь</option>
                                                </select>
                                            </div>

                                            <div className="form-field">
                                                <div className="answer-options-header">
                                                    <p>Варіанти відповіді</p>
                                                    <p className="field-hint">Позначте правильні</p>
                                                </div>
                                                
                                                {(ques.variants.map((variant, varIndex) => {
                                                    return <div className="answer-option-row" key={varIndex}>
                                                        <input onChange={(e) => {
                                                            if (e.target.checked) {
                                                                setNewTest((prev) => ({
                                                                    ...prev,
                                                                    questions: prev.questions.map((quesItem, quesIndex) => {
                                                                        if ((quesIndex === index) && quesItem.type === "multiple") return {
                                                                            ...quesItem,
                                                                            rightAnswer: [...quesItem.rightAnswer, varIndex]
                                                                        }

                                                                        return quesItem
                                                                    })
                                                                }))
                                                            } else {
                                                                setNewTest((prev) => ({
                                                                    ...prev,
                                                                    questions: prev.questions.map((quesItem, quesIndex) => {
                                                                        if ((quesIndex === index) && quesItem.type === "multiple") return {
                                                                            ...quesItem,
                                                                            rightAnswer: quesItem.rightAnswer.filter((answer) => {
                                                                                return answer !== varIndex
                                                                            })
                                                                        }

                                                                        return quesItem
                                                                    })
                                                                }))
                                                            }
                                                        }} type="checkbox" checked={ques.rightAnswer.includes(varIndex)} id={`correct-${ques.id}-${varIndex}`} name={`correct-${ques.id}`} />
                                                        
                                                        <input onChange={e => {
                                                            const value = e.target.value

                                                            setNewTest((prev) => ({
                                                                ...prev,
                                                                questions: prev.questions.map((quesItem, quesIndex) => {
                                                                    if ((quesIndex === index) && quesItem.type !== "text") return {
                                                                        ...quesItem,
                                                                        variants: quesItem.variants.map((subVariant, subVarIndex) => {
                                                                            if (subVarIndex === varIndex) return value

                                                                            return subVariant
                                                                        })
                                                                    }

                                                                    return quesItem
                                                                })
                                                            }))
                                                        }} placeholder={`Варіант ${varIndex + 1}`} required value={variant} type="text" />
                                                        
                                                        <button type="button" onClick={() => {
                                                            setNewTest((prev) => ({
                                                                ...prev,
                                                                questions: prev.questions.map((quesItem, quesIndex) => {
                                                                    if ((quesIndex === index) && quesItem.type === "multiple") return {
                                                                        ...quesItem,
                                                                        rightAnswer: quesItem.rightAnswer.filter((rightItem) => {
                                                                            return rightItem !== varIndex
                                                                        }).map((rightItem) => {
                                                                            if (rightItem > varIndex) return rightItem - 1

                                                                            return rightItem
                                                                        }),
                                                                        variants: quesItem.variants.filter((_, subVarIndex) => {
                                                                            return subVarIndex !== varIndex
                                                                        })
                                                                    }
                                                                    
                                                                    return quesItem
                                                                })
                                                            }))
                                                        }} className="remove-variant-button" style={(ques.variants.length <= 2) ? {display: "none"} : {display: "block"}}>
                                                            <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                                                                <path
                                                                    d="M6 6L18 18M18 6L6 18"
                                                                    stroke="currentColor"
                                                                    strokeWidth="2"
                                                                    strokeLinecap="round"
                                                                />
                                                            </svg>
                                                        </button>
                                                    </div>
                                                }))}

                                                <button className="text-button purple" type="button" onClick={() => {
                                                    setNewTest((prev) => ({
                                                        ...prev,
                                                        questions: prev.questions.map((quesItem, quesIndex) => {
                                                            if ((quesIndex === index) && quesItem.type === "multiple") {
                                                                return {
                                                                    ...quesItem,
                                                                    variants: [...quesItem.variants, ""]
                                                                }
                                                            }

                                                            return quesItem
                                                        })
                                                    }))
                                                }}>+ Додати варіант</button>
                                            </div>
                                        </div>
                                    )}

                                    {(ques.type === "text") && (
                                        <div className="test-editor-fieldset">
                                            <div className="test-question-header">
                                                <p className="label">Запитання {index + 1}</p>
                                                <button onClick={() => {
                                                    setNewTest((prev) => ({
                                                        ...prev,
                                                        questions: prev.questions.filter((item) => {
                                                            return item.id !== ques.id
                                                        }).map((item) => {
                                                            if (item.id > ques.id) return {
                                                                ...item,
                                                                id: item.id - 1
                                                            }

                                                            return item
                                                        })
                                                    }))
                                                }} style={(newTest.questions.length <= 1) ? { display: "none" } : { display: "block" }} type="button">Видалити запитання</button>
                                            </div>

                                            <div className="form-field">
                                                <p>Текст запитання</p>
                                                <input placeholder="Введіть запитання" required type="text" onChange={e => {
                                                    const question = e.target.value

                                                    setNewTest((prev) => ({
                                                        ...prev,
                                                        questions: prev.questions.map((item, subIndex) => {
                                                            if (subIndex === index) return {
                                                                ...item, question
                                                            }

                                                            return item
                                                        })
                                                    }))
                                                }} value={ques.question} />
                                            </div>

                                            <div className="form-field">
                                                <p>Тип відповіді</p>
                                                <select value={ques.type} onChange={e => {
                                                    const type = e.target.value

                                                    if (type === "single") {
                                                        setNewTest((prev) => ({
                                                            ...prev,
                                                            questions: prev.questions.map((item, subItem) => {
                                                                if (subItem === index) return {
                                                                    ...item,
                                                                    type: "single",
                                                                    variants: ["", ""],
                                                                    rightAnswer: null
                                                                }

                                                                return item
                                                            })
                                                        }))
                                                    }

                                                    if (type === "multiple") {
                                                        setNewTest((prev) => ({
                                                            ...prev,
                                                            questions: prev.questions.map((item, subItem) => {
                                                                if (subItem === index) return {
                                                                    ...item,
                                                                    type: "multiple",
                                                                    variants: ["", ""],
                                                                    rightAnswer: []
                                                                }

                                                                return item
                                                            })
                                                        }))
                                                    }

                                                    if (type === "text") {
                                                        setNewTest((prev) => ({
                                                            ...prev,
                                                            questions: prev.questions.map((item, subItem) => {
                                                                if (subItem === index) return {
                                                                    id: item.id,
                                                                    type: "text",
                                                                    question: item.question,
                                                                    rightAnswer: ""
                                                                }

                                                                return item
                                                            })
                                                        }))
                                                    }
                                                }}>
                                                    <option value="single">Одна відповідь</option>
                                                    <option value="multiple">Кілька відповідей</option>
                                                    <option value="text">Текстова відповідь</option>
                                                </select>
                                            </div>

                                            <div className="form-field">
                                                <div className="answer-options-header">
                                                    <p>Правильна відповідь</p>
                                                </div>

                                                <input placeholder="Введіть правильну відповідь" required type="text" onChange={e => {
                                                    const rightAnswer = e.target.value

                                                    setNewTest((prev) => ({
                                                        ...prev,
                                                        questions: prev.questions.map((item, subIndex) => {
                                                            if (subIndex === index && item.type === "text") return {
                                                                ...item, rightAnswer
                                                            }

                                                            return item
                                                        })
                                                    }))
                                                }} value={ques.rightAnswer} />
                                            </div>
                                        </div>
                                    )}
                                </>
                            )
                        })}

                        <button className="add-question-button" type="button" onClick={() => {
                            setNewTest((prev) => ({
                                ...prev,
                                questions: [
                                    ...prev.questions, 
                                    {
                                        id: (prev.questions.at(-1)?.id ?? 0) + 1,
                                        type: "single",
                                        question: "",
                                        variants: ["", ""],
                                        rightAnswer: null
                                    }
                                ]
                            }))
                        }}>+ Додати запитання</button>

                        {creatingErrorText && <p className="error-message">{creatingErrorText}</p>}

                        <div className="form-actions">
                            <button className="create-test-button creator" type="submit">Створити тест</button>
                        </div>

                    </form>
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

export default CreateTestPage