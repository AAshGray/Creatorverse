import { useState, useEffect, useContext } from "react";
import { useParams, Link } from "react-router-dom";

import { supabase } from "@/client";
import { CreatorsContext } from "@/context/CreatorsContext";
import CreatorForm from "@/components/CreatorForm";
import DeleteCreatorButton from "../components/DeleteCreatorButton";

export default function EditCreator() {

    const { id } = useParams();
    const { creators } = useContext(CreatorsContext);

    const [creator, setCreator] = useState(() => creators.find((c) => c.id === parseInt(id)) || null);
    const [loading, setLoading] = useState(!creator);
    const [error, setError] = useState(null);
    
    useEffect(() => {
        if (creator) return; // already found in context

        async function fetchCreator() {
            try {
                const { data, error } = await supabase
                    .from("creators")
                    .select("*")
                    .eq("id", id)
                    .single();
                if (error) throw error;
                setCreator(data);
            } catch {
                setError("Creator not found");
            } finally {
                setLoading(false);
            }
        }

        fetchCreator();
    }, [id, creator]);

    if (loading) return <><p>Loading...</p></>;
    if (error) return (
        <div>
            <p>{error}</p>
            <Link to="/">View All Creators</Link>
        </div>
    );

    return (
        <>
        <CreatorForm creator={creator} />
        <footer>
            <DeleteCreatorButton 
                creator={creator} 
                creators={creators} 
                setCreators={() => {}} 
                setError={setError} 
            />
        </footer>
        </>
    );
}