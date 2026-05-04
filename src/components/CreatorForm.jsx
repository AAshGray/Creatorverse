import { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/client";
import { CreatorsContext } from "@/context/CreatorsContext";
import Card from "@/components/Card";

export default function CreatorForm({creator}) {
    const { creators, setCreators } = useContext(CreatorsContext);

    const [form, setForm] = useState({
        name:  creator ?.name || "",
        url:  creator ?.url || "",
        description:  creator ?.description || "",
        imageURL:  creator ?.imageURL || "",
    });

    const [newCreator, setNewCreator] = useState(null);

    const [formError, setFormError] = useState("");
    const [nameError, setNameError] = useState("");
    const [urlError, setUrlError] = useState("");
    const [imageURLError, setImageURLError] = useState("");

    function handleChange(e) {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    }

    async function handleSubmit(e) {
        e.preventDefault();

        if (!form.name || !form.url) {
            setNameError(!form.name ? "Name is required" : "");
            setUrlError(!form.url ? "URL is required" : "");
            return;
        }

        if (form.url && !/^https?:\/\//i.test(form.url)) {
            setUrlError("URL must start with http:// or https://");
            return;
        }

        if (form.imageURL && !/^https?:\/\//i.test(form.imageURL)) {
            setImageURLError    ("Image URL must start with http:// or https://");
            return;
        }

        if (!creator && form.name && form.url) {
            if (creators.some((c) => c.name.toLowerCase() === form.name.toLowerCase())) {
                setNameError("A creator with this name already exists");
                return;
            }
            if (creators.some((c) => c.url.toLowerCase() === form.url.toLowerCase())) {
                setUrlError("A creator with this URL already exists");
                return;
            }
        }
        if (creator) {
            try {
                const { data, error } = await supabase
                    .from("creators")
                    .update(form)
                    .eq("id", creator.id)
                    .select()
                    .single();
                if (error) throw error;
                setCreators(creators.map((c) => (c.id === creator.id ? data : c)));
                setNewCreator(data);
                setFormError("");
            } catch (error) {
                console.error("Unexpected error updating creator:", error);
                setFormError("An unexpected error occurred while updating the creator");
            }
                } else {
            try {
                const { data, error } = await supabase
                    .from("creators")
                    .insert(form)
                    .select()
                    .single();
                if (error) throw error;
                setCreators([...creators, data]);
                setNewCreator(data);
                setForm({ name: "", url: "", description: "", imageURL: "" });
                setNameError("");
                setUrlError("");
                setImageURLError("");
            } catch (error) {
                console.error("Unexpected error adding creator:", error);
                setFormError("An unexpected error occurred while adding the creator");
            }
        }
    }
    
    if (newCreator) {
        return (
            <article>
                <header><h2>Creator {creator ? "Updated" : "Added"} Successfully!</h2></header>
                <Card {...newCreator} />
                <footer>
                    <Link to="/">View All Creators</Link>
                </footer>
            </article>
        );
    }

    return (
        <article>
            <form onSubmit={handleSubmit}>
                <header><h2>{creator ? "Edit Creator" : "Add New Creator"}</h2></header>
                <label>
                    Name:
                    <input type="text" name="name" value={form.name} onChange={handleChange} required />
                    {nameError && <small style={{ color: "red" }}>{nameError}</small>}
                </label>
                <label>
                    URL:
                    <input type="text" name="url" value={form.url} onChange={handleChange} required />
                    {urlError && <small style={{ color: "red" }}>{urlError}</small>}
                </label>
                <label>
                    Description:
                    <textarea name="description" value={form.description} onChange={handleChange} />
                </label>
                <label>
                    Image URL:
                    <input type="text" name="imageURL" value={form.imageURL} onChange={handleChange} />
                    {imageURLError && <small style={{ color: "red" }}>{imageURLError}</small>}
                </label>
                {formError && <small style={{ color: "red" }}>{formError}</small>}
                <button type="submit">{creator ? "Update Creator" : "Add Creator"}</button>
            </form>
        </article>
    );
}