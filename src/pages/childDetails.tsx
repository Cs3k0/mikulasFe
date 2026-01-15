import { useParams } from 'react-router-dom';
import { useDataContext } from '../dataContext';

export function ChildDetails() {
  const { id } = useParams();
  const { children, toyToChild, toys } = useDataContext();
  const child = children.find(c => c.id === Number(id));
  if (!child) return <div>Gyerek nem található.</div>;
  const assignedToys = toyToChild.filter(t => t.childId === child.id).map(tc => toys.find(t => t.id === tc.toyId)).filter(Boolean);
  return (
    <div>
      <h2>{child.name} ({child.country})</h2>
      <div>Cím: {child.address}</div>
      <div>Jó gyerek? {child.good ? 'Igen' : 'Nem'}</div>
      <h3>Ajándékok:</h3>
      <ul>
        {assignedToys.map((toy, i) => toy && <li key={i}>{toy.name}</li>)}
      </ul>
    </div>
  );
}
