import { useContext } from "react";
import { Link } from "react-router-dom";
import Card from "@/components/Card";
import { CreatorsContext } from "@/context/CreatorsContext";

export default function ShowCreators() {
    const { creators } = useContext(CreatorsContext);

    const isLoading = !creators;

    if (isLoading) {
        return (
            <section>
                <header>
                    <h2>Creators</h2>
                </header>
                <article><p>Loading...</p></article>
            </section>
        );
    }

    return (
        <section>
            <header>
                <h2>Creators</h2>
            </header>

            {creators.length === 0 ? (
                <article>
                    <p>No creators yet!</p>
                    <Link to="/add">Add your first creator</Link>
                </article>
            ) : (
                <div className="creator-grid">
            <article style={{
                border: '2px dashed var(--muted-border-color)',
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
            }}>
                <header><h2>Add A Creator</h2></header>
                <Link to="/add" style={{ textDecoration: 'none', display: 'block', padding: '1rem 0', margin: 'auto 0' }}>
                    <span style={{ fontSize: '4rem', color: 'var(--primary)', lineHeight: '1' }}>+</span>
                    <p>Add New Creator</p>
                </Link>
                <footer style={{ visibility: 'hidden' }}>
                    <div className="grid"><button>View</button></div>
                </footer>
            </article>

                    {creators.map((creator) => (
                        <Card 
                            key={creator.id} 
                            {...creator} 
                        />
                    ))}
                </div>
            )}
        </section>
    );
}