export type StatsType = {
    id: string,
    lastResult: number,
    bestResult: number
}

type UpdateProps = {
    testId: string,
    lastResult: number
}

function IsStats(stats: unknown): stats is StatsType {
    return (
        typeof stats === "object" &&
        stats !== null &&
        "id" in stats &&
        typeof stats.id === "string" &&
        "lastResult" in stats &&
        typeof stats.lastResult === "number" &&
        "bestResult" in stats &&
        typeof stats.bestResult === "number"
    )
}

function IsValidStructure(stats: unknown): stats is StatsType[] {
    return Array.isArray(stats) && stats.every(IsStats)
}

export function getUserStats(): StatsType[] | null {
    const stats = localStorage.getItem("UserStats")

    try {
        const parsedStats: unknown = JSON.parse(stats ?? "[]")
        const isValidStats = IsValidStructure(parsedStats)

        if (isValidStats) {
            return parsedStats
        }
        
        return null
    } catch {
        return null
    }
}

export function UpdateUserStats({testId, lastResult} : UpdateProps) {
    const stats = getUserStats()

    if (stats) {
        const testStats = stats.find((item) => {return item.id === testId})

        const bestResult = testStats 
            ? Math.max(testStats.bestResult, lastResult) 
            : lastResult

        const newItemStats = {
            id: testId,
            lastResult: lastResult,
            bestResult: bestResult
        }

        const newStats = stats.map((item) => {
            if (item.id === testId) {
                return newItemStats
            } else {
                return item
            }
        })

        if (!testStats) {
            newStats.push(newItemStats)
        }

        localStorage.setItem("UserStats", JSON.stringify(newStats))
    }
}