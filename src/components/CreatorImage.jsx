import { useState } from "react";

const CreatorImage = ({ creator }) => {
    const [imgError, setImgError] = useState(false);

    // Define the path to your public fallback image
    const fallbackImage = "/Placeholder_view_vector.svg";

    return (
        <img
            src={creator.imageURL && !imgError ? creator.imageURL : fallbackImage}
            alt={`${creator.name} logo`}
            onError={() => setImgError(true)}
        />
    );
};

export default CreatorImage;