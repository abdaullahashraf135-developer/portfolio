import HomeScreen from "../src/screens/home.screen";
import Tape from "../src/components/tape";

export default function Home() {
    return (
        <>
            <main className="flex min-h-screen flex-col items-center justify-between h-screen">
                <HomeScreen />
            </main>
            <Tape />
        </>
    )
}