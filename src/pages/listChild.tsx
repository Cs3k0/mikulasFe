import { useDataContext } from '../dataContext';
import styles from './listChild.module.css';

export function Main() {
    const { children } = useDataContext();
    return (
        <div>
            <h1>Gyerekek listája</h1>
            <table className={styles.table}>
                <thead>
                    <tr>
                        <th className={styles.th}>Név</th>
                        <th className={styles.th}>Ország</th>
                        <th className={styles.th}>Jó vagy rossz?</th>
                    </tr>
                </thead>
                <tbody>
                    {children.map(child => (
                        <tr key={child.id}>
                            <td className={styles.td}>{child.name}</td>
                            <td className={styles.td}>{child.country}</td>
                            <td className={styles.td}>{child.good ? 'Jó' : 'Rossz'}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
        
    );
}