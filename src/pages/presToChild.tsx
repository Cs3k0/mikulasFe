import { useState } from 'react';
import { useDataContext } from '../dataContext';

export function PresentsToChildren() {
    const { children, toys, assignToy, removeToyFromChild } = useDataContext();
    const [selectedChild, setSelectedChild] = useState<number>(children[0]?.id || 0);
    const [selectedToy, setSelectedToy] = useState<number>(toys[0]?.id || 0);

    const handleAssign = async (e: React.FormEvent) => {
        e.preventDefault();
        await assignToy(selectedChild, selectedToy);
    };

    const handleRemove = async (toyId: number) => {
        await removeToyFromChild(selectedChild, toyId);
    };

    const selectedChildObj = children.find(child => child.id === selectedChild);
    const assignedToys =
        (selectedChildObj && Array.isArray(selectedChildObj.toyIds)
            ? selectedChildObj.toyIds.map(id => toys.find(toy => toy.id === id)).filter(Boolean)
            : []
        );

    return (
        <div>
            <h1>Ajándék hozzárendelése gyerekhez</h1>
            <form onSubmit={handleAssign}>
                <label htmlFor="child-select">Gyerek kiválasztása:</label>
                <select
                    id="child-select"
                    value={selectedChild}
                    onChange={e => setSelectedChild(Number(e.target.value))}
                >
                    {children.map(child => (
                        <option key={child.id} value={child.id}>{child.name}</option>
                    ))}
                </select>
                <label htmlFor="toy-select">Ajándék kiválasztása:</label>
                <select
                    id="toy-select"
                    value={selectedToy}
                    onChange={e => setSelectedToy(Number(e.target.value))}
                >
                    {toys.map(toy => (
                        <option key={toy.id} value={toy.id}>{toy.name}</option>
                    ))}
                </select>
                <button type="submit">Hozzárendel</button>
            </form>
            <h2>Hozzárendelt ajándékok</h2>
            <ul>
                {assignedToys.map((toy, i) => (
                    <li key={i}>
                        {toy.name} <button onClick={() => handleRemove(toy.id)}>Eltávolít</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}