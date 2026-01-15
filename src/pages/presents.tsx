import { useState } from 'react';
import { useDataContext } from '../dataContext';

type Material = 'wood' | 'plastic' | 'metal' | 'other';

const materialOptions: Material[] = ['wood', 'plastic', 'metal', 'other'];

function isMaterial(value: string): value is Material {
    return materialOptions.includes(value as Material);
}

export function Presents() {
    const { toys, addToy, deleteToy } = useDataContext();
    const [name, setName] = useState('');
    const [material, setMaterial] = useState<Material>('wood');
    const [weight, setWeight] = useState(0);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await addToy({ name, material, weight });
        setName('');
        setMaterial('wood');
        setWeight(0);
    };

    return (
        <div>
            <h1>Ajándékok</h1>
            <form onSubmit={handleSubmit}>
                <input value={name} onChange={e => setName(e.target.value)} placeholder="Név" required />
                <label htmlFor="material-select">Anyag:</label>
                <select
                    id="material-select"
                    value={material}
                    onChange={e => {
                        if (isMaterial(e.target.value)) {
                            setMaterial(e.target.value);
                        }
                    }}
                >
                    <option value="wood">Fa</option>
                    <option value="plastic">Műanyag</option>
                    <option value="metal">Fém</option>
                    <option value="other">Egyéb</option>
                </select>
                <input type="number" value={weight} onChange={e => setWeight(Number(e.target.value))} placeholder="Súly (g)" required />
                <button type="submit">Hozzáadás</button>
            </form>
            <ul>
                {toys.map(toy => (
                    <li key={toy.id}>
                        {toy.name} ({toy.material}, {toy.weight}g)
                        <button onClick={() => deleteToy(toy.id)}>Törlés</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export interface Toy {
    id: number;
    name: string;
    material: Material;
    weight: number;
}