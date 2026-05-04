import { supabase } from '@/client';
import { useNavigate } from 'react-router-dom';

const DeleteCreatorButton = ({ creator, creators, setCreators, setError }) => {
    const navigate = useNavigate();

    async function handleDelete() {
        if (!creator) return;
        if (!window.confirm("Are you sure you want to delete this creator?")) return;

        try {
            const { error } = await supabase
                .from("creators")
                .delete()
                .eq("id", creator.id);

            if (error) throw error;

            // Update local state if the list is provided
            if (setCreators && creators) {
                setCreators(creators.filter((c) => c.id !== creator.id));
            }

            window.alert("Creator deleted successfully!");
            navigate("/");
        } catch (error) {
            console.error("Unexpected error deleting creator:", error);
            if (setError) {
                setError("Failed to delete creator. Please try again.");
            }
        }
    }

    return (
        <button 
            onClick={handleDelete} 
            style={{ 
                width: '100%',
                backgroundColor: 'red',
                color: 'white',
                marginTop: '10px'
            }}
        >
                Delete Creator
        </button>
    );
};

export default DeleteCreatorButton;