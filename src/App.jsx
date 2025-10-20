import Header from "./Components/Header"
import Entry from "./Components/Entry"
import data from "./data"

export default function App() {
    const entryElement = data.map((data) => {
        return(
            <Entry 
                key={data.id}
                {...data}
            />
        )
    })
    return (
        <>
            <main>
                <Header />
                {entryElement}
            </main>
            <span className="footer">Dom Stockbridge March 25</span>
        </>
    )
}