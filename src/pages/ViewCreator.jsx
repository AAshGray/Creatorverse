import { useState, useEffect, useContext } from "react";
import { useParams } from "react-router-dom";

import { supabase } from "@/client";

import { CreatorsContext } from "@/context/CreatorsContext";
import Card from "@/components/Card";
import DeleteCreatorButton from "@/components/DeleteCreatorButton";

export default function ViewCreator() {
    const { id } = useParams();
    const { creators, setCreators } = useContext(CreatorsContext);

    const [creator, setCreator] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchCreator() {
            setLoading(true);

            if (creators.length > 0) {
                const result = creators.find((c) => c.id === parseInt(id));
                if (result) {
                    setCreator(result);
                    setLoading(false);
                    return;
                }
            }

            try {
                const { data, error } = await supabase
                    .from("creators")
                    .select("*")
                    .eq("id", id)
                    .single();
                if (error) throw error;
                setCreator(data);
            } catch (error) {
                console.error("Unexpected error fetching creator:", error);
            } finally {
                setLoading(false);
            }
        }
        if (id) {
            fetchCreator();
        }
    }, [id, creators]);

    

    return (
        <article>
            {loading && <p>Loading...</p>}
            {!loading && creator && (
                <>
                    <Card id={creator.id} name={creator.name} description={creator.description} url={creator.url} imageURL={creator.imageURL} />
                    {error && <p style={{ color: "red" }}>{error}</p>}
                    <footer style={{ marginTop: 'var(--pico-block-spacing-vertical)' }}>
                        <p></p>
                        <DeleteCreatorButton 
                            creator={creator} 
                            creators={creators} 
                            setCreators={setCreators} 
                            setError={setError} 
                        />
                    </footer>

                </>
            )}
        </article>
    );
}