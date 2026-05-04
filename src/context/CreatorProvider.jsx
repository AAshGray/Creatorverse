import { useState, useEffect} from 'react';
import { supabase } from '../client';
import { CreatorsContext } from './CreatorsContext';

export function CreatorsProvider({ children }) {
    const [creators, setCreators] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchCreators() {
           setLoading(true);
           try {
                const { data, error } = await supabase
                    .from("creators")
                    .select("*");
                if (error) throw error;
                setCreators(data);
              } catch (error) {
                console.error("Unexpected error fetching creators:", error);
              } finally {
                setLoading(false);
              }
        }
        fetchCreators();
    }, []);

    return (
        <CreatorsContext.Provider value={{ creators, setCreators, loading }}>
            {children}
        </CreatorsContext.Provider>
    );
}

