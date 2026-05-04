import { useLocation, Link } from 'react-router-dom';
import CreatorImage from '@/components/CreatorImage';

export default function Card({ id, name, description, url, imageURL }) {
    const location = useLocation();
    const isViewPage = location.pathname.startsWith('/view/');

    return (
        <article style={{ display: 'flex', flexDirection: 'column' }}>
            <header><h2 style={{ wordBreak: 'break-word', overflowWrap: 'break-word', hyphens: 'auto' }}>{name}</h2></header>
            <p> {description}</p>
            <CreatorImage creator={{ name, imageURL }} />
            
            <footer style={{ marginTop: 'auto' }}>
                <p><a href={url} target="_blank" rel="noreferrer">Visit Channel</a></p>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {!isViewPage && <Link to={`/view/${id}`} role="button">View Creator</Link>}
                    <Link to={`/edit/${id}`} role="button">Edit Creator</Link>
                </div>
            </footer>
        </article>
    );
}