import { useState, Fragment } from "react"
import { useNavigate } from "react-router"
import { getTests, addTest } from "../../utils/TestStorage"
import type { QuestionType, TestType } from "../../utils/TestStorage"
import type { Dispatch, SetStateAction } from "react"
import './CreateTestPage.css'
import AppFooter from "../../components/AppFooter/AppFooter"
import AppHeader from "../../components/AppHeader/AppHeader"

type QuestionTypeSelectProps = {
    setNewTest: Dispatch<SetStateAction<TestType>>
    ques: QuestionType,
    index: number
}

type CreateTestFormProps = {
    tests: TestType[]
}

function generateId(tests: TestType[]): string {
    const newId = Math.random().toString(36).slice(2, 8);

    const isSameId = tests.some(test => test.id === newId)

    if (isSameId) {
        return generateId(tests)
    } else {
        return newId
    }
}

function createEmptyTest(tests: TestType[]): TestType {
    return {
        id: generateId(tests),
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
    }
}

function QuestionTypeSelect({setNewTest, ques, index}: QuestionTypeSelectProps) {
    return (
        <select id={`question-type-${ques.id}`} value={ques.type} onChange={e => {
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
    )
}

function validateDraft(newTest: TestType): string | null {
    if ((newTest.name.trim() === "")) {
        return "Не введено назву тесту"
    }

    if ((newTest.description.trim() === "")) {
        return "Не введено опису тесту"
    }

    for (const [index, item] of newTest.questions.entries()) {
        if (item.question.trim() === "") {
            return `Питання ${index + 1}: не введено назву питання`
        }

        if (item.type === "single" || item.type === "multiple") {
            for (const [subIndex, subItem] of item.variants.entries()) {
                if (subItem.trim() === "") {
                    return `Питання ${index + 1} варіант ${subIndex + 1}: не введено назву варіанту`
                }
            }
        }

        if ((item.type === "single" && item.rightAnswer === null) || 
        (item.type === "multiple" && item.rightAnswer.length === 0)) {
            return `Питання ${index + 1}: не обрано правильну відповідь`
        }

        if (item.type === "text" && item.rightAnswer.trim() === "") {
            return `Питання ${index + 1}: не введено текстову відповідь`
        }
    }

    return null
}

function CreateTestForm({tests}: CreateTestFormProps) {
    const navigate = useNavigate()
    const [creatingErrorText, setCreatingErrorText] = useState("")
    const [newTest, setNewTest] = useState<TestType>(() => createEmptyTest(tests))

    return (
        <>
            <AppHeader type="back-to-home" />

            <main>
                <div className="content">
                    <div className="test-creator-header">
                        <h1>Створити тест</h1>
                        <p>Додайте основну інформацію та запитання з правильними відповідями</p>
                    </div>
                    
                    <form className="test-creator-form" onSubmit={e => {
                        e.preventDefault()

                        const validationError  = validateDraft(newTest)

                        if (validationError) {
                            setCreatingErrorText(validationError)
                            return
                        }

                        setCreatingErrorText("")
                        
                        const isConfirmed = window.confirm("Чи впевнені ви в тому, що хочете створити тест?")

                        if (isConfirmed) {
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

                            const isAdded = addTest(preparedNewTest)

                            if (!isAdded) {
                                setCreatingErrorText("Не вдалося зберегти тест. Введені дані залишилися у формі")
                            } else {
                                navigate('/')
                            }
                        }
                    }}>
                        <div className="test-editor-fieldset">
                            <p className="label">Основна інформація</p>

                            <div className="form-field">
                                <label htmlFor="test-name">Назва тесту</label>
                                <input id="test-name" placeholder="Наприклад, Основи веброзробки" required type="text" onChange={e => {
                                    const name = e.target.value

                                    setNewTest((prev) => ({
                                        ...prev, name
                                    }))
                                }} />
                            </div>

                            <div className="form-field">
                                <label htmlFor="test-desc">Опис</label>
                                <textarea id="test-desc" placeholder="Коротко опишіть, які знання перевіряє тест" required onChange={e => {
                                    const description = e.target.value

                                    setNewTest((prev) => ({
                                        ...prev, description
                                    }))
                                }} />
                            </div>
                        </div>

                        {newTest.questions.map((ques, index) => {
                            return (
                                <Fragment key={ques.id}>
                                    {(ques.type === "single") && (
                                        <div className="test-editor-fieldset">
                                            <div className="test-question-header">
                                                <p className="label">Запитання {index + 1}</p>
                                                <button onClick={() => {
                                                    setNewTest((prev) => ({
                                                        ...prev,
                                                        questions: prev.questions.filter((item) => {
                                                            return item.id !== ques.id
                                                        })
                                                    }))
                                                }} style={(newTest.questions.length <= 1) ? { display: "none" } : { display: "block" }} type="button">Видалити запитання</button>
                                            </div>

                                            <div className="form-field">
                                                <label htmlFor={`ques-name-${ques.id}`}>Текст запитання</label>
                                                <input id={`ques-name-${ques.id}`} placeholder="Введіть запитання" required type="text" onChange={e => {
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
                                                <label htmlFor={`question-type-${ques.id}`}>Тип відповіді</label>
                                                <QuestionTypeSelect setNewTest={setNewTest} ques={ques} index={index}/>
                                            </div>

                                            <div className="form-field">
                                                <div className="answer-options-header">
                                                    <p>Варіанти відповіді</p>
                                                    <p className="field-hint">Позначте правильні</p>
                                                </div>

                                                {(ques.variants.map((variant, varIndex) => {
                                                    return <div className="answer-option-row" key={varIndex}>
                                                        <input aria-label={`Варіант ${varIndex + 1} правильний`} onChange={() => {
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
                                                        }} aria-label={`Текст варіанта ${varIndex + 1}`} placeholder={`Варіант ${varIndex + 1}`} required value={variant} type="text" />
                                                        
                                                        <button type="button" aria-label={`Видалити варіант ${varIndex + 1}`} onClick={() => {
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
                                                        })
                                                    }))
                                                }} style={(newTest.questions.length <= 1) ? { display: "none" } : { display: "block" }} type="button">Видалити запитання</button>
                                            </div>

                                            <div className="form-field">
                                                <label htmlFor={`ques-name-${ques.id}`}>Текст запитання</label>
                                                <input id={`ques-name-${ques.id}`} placeholder="Введіть запитання" required type="text" onChange={e => {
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
                                                <label htmlFor={`question-type-${ques.id}`}>Тип відповіді</label>
                                                <QuestionTypeSelect setNewTest={setNewTest} ques={ques} index={index}/>
                                            </div>

                                            <div className="form-field">
                                                <div className="answer-options-header">
                                                    <p>Варіанти відповіді</p>
                                                    <p className="field-hint">Позначте правильні</p>
                                                </div>
                                                
                                                {(ques.variants.map((variant, varIndex) => {
                                                    return <div className="answer-option-row" key={varIndex}>
                                                        <input aria-label={`Варіант ${varIndex + 1} правильний`} onChange={(e) => {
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
                                                        }} aria-label={`Текст варіанта ${varIndex + 1}`} placeholder={`Варіант ${varIndex + 1}`} required value={variant} type="text" />
                                                        
                                                        <button type="button" aria-label={`Видалити варіант ${varIndex + 1}`} onClick={() => {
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
                                                        })
                                                    }))
                                                }} style={(newTest.questions.length <= 1) ? { display: "none" } : { display: "block" }} type="button">Видалити запитання</button>
                                            </div>

                                            <div className="form-field">
                                                <label htmlFor={`ques-name-${ques.id}`}>Текст запитання</label>
                                                <input id={`ques-name-${ques.id}`} placeholder="Введіть запитання" required type="text" onChange={e => {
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
                                                <label htmlFor={`question-type-${ques.id}`}>Тип відповіді</label>
                                                <QuestionTypeSelect setNewTest={setNewTest} ques={ques} index={index}/>
                                            </div>

                                            <div className="form-field">
                                                <div className="answer-options-header">
                                                    <label htmlFor={`right-answer-${ques.id}`}>Правильна відповідь</label>
                                                </div>

                                                <input id={`right-answer-${ques.id}`} placeholder="Введіть правильну відповідь" required type="text" onChange={e => {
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
                                </Fragment>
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
                            <button className="primary-button creator" type="submit">Створити тест</button>
                        </div>

                    </form>
                </div>
            </main>

            <AppFooter />
        </>
    )
}

function CreateTestPage() {
    const tests = getTests()

    if (tests === null) {
        return (
            <>
                <AppHeader type="back-to-home" />
                <main>
                    <div className="content">
                        <h1>Не вдалося прочитати тести</h1>
                        <p>Відновіть початкові тести на головній сторінці.</p>
                    </div>
                </main>
                <AppFooter />
            </>
        )
    }

    return <CreateTestForm tests={tests} />
}

export default CreateTestPage