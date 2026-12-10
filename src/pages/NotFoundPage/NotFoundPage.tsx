import { useNavigate } from "react-router"
import AppFooter from "../../components/AppFooter/AppFooter"
import AppHeader from "../../components/AppHeader/AppHeader"

function NotFoundPage() {
    const navigate = useNavigate()

    return (
        <>
            <AppHeader type="back-to-home" />

            <main>
                <div className="content">
                    <div>
                        <h1 style={{ marginBottom: "0.5rem" }}>Сторінку не знайдено!</h1>
                    </div>
                </div>
            </main>

            <AppFooter />
        </>
    )
}

export default NotFoundPage