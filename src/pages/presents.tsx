import { useState } from 'react';
import { useDataContext } from '../dataContext';
import styles from './listChild.module.css';


type Material = 'wood' | 'plastic' | 'metal' | 'other';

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
                    onChange={e => setMaterial(e.target.value as Material)}
                >
                    <option value="wood">Fa</option>
                    <option value="plastic">Műanyag</option>
                    <option value="metal">Fém</option>
                    <option value="other">Egyéb</option>
                </select>
                <input type="number" value={weight} onChange={e => setWeight(Number(e.target.value))} placeholder="Súly (g)" required />
                <button type="submit">Hozzáadás</button>
            </form>
            <table className={styles.table}>
                <thead>
                    <tr>
                        <th className={styles.th}>Név</th>
                        <th className={styles.th}>Anyag</th>
                        <th className={styles.th}>Súly</th>
                        <th className={styles.th}>Törlés</th>
                    </tr>
                </thead>
                <tbody>
                    {toys.map(toy => (
                        <tr key={toy.id}>
                            <td className={styles.td}>{toy.name}</td>
                            <td className={styles.td}>{toy.material}</td>
                            <td className={styles.td}>{toy.weight}</td>
                            <td className={styles.td}><button onClick={() => deleteToy(toy.id)}>Törlés</button></td>

                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}