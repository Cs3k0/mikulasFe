import { useDataContext } from '../dataContext';

export function Main() {
    const { children } = useDataContext();
    return (
        <div>
            <h1>Gyerekek listája</h1>
            <ul>
                {children.map(child => (
                    <li key={child.id}>
                         {child.name} – {child.country} – {child.good ? 'Jó' : 'Rossz'}
                    </li>
                ))}
            </ul>
        </div>
    );
}