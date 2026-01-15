import React, { createContext, useContext, useEffect, useState } from 'react';
import type { Child } from './interfaces/Child';
import type { Toy } from './interfaces/Toy';
import type { ToyToChild } from './interfaces/ToyToChild';

const baseUrl = 'http://localhost:3000'; 

interface DataContextType {
	children: Child[];
	toys: Toy[];
	toyToChild: ToyToChild[];
	fetchChildren: () => Promise<void>;
	fetchToys: () => Promise<void>;
	fetchToyToChild: () => Promise<void>;
	addToy: (toy: Omit<Toy, 'id'>) => Promise<void>;
	deleteToy: (id: number) => Promise<void>;
	assignToy: (childId: number, toyId: number) => Promise<void>;
	removeToyFromChild: (childId: number, toyId: number) => Promise<void>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
	const [childrenList, setChildrenList] = useState<Child[]>([]);
	const [toys, setToys] = useState<Toy[]>([]);
	const [toyToChild, setToyToChild] = useState<ToyToChild[]>([]);

	const fetchChildren = async () => {
		const res = await fetch(`${baseUrl}/children`);
		setChildrenList(await res.json());
	};
	const fetchToys = async () => {
		const res = await fetch(`${baseUrl}/toys`);
		setToys(await res.json());
	};
	const fetchToyToChild = async () => {
		const res = await fetch(`${baseUrl}/childrentotoy`);
		const data = await res.json();
		setToyToChild(Array.isArray(data) ? data : []);
	};
	const addToy = async (toy: Omit<Toy, 'id'>) => {
		await fetch(`${baseUrl}/toys`, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(toy)
		});
		await fetchToys();
	};
	const deleteToy = async (id: number) => {
		await fetch(`${baseUrl}/toys/${id}`, { method: 'DELETE' });
		await fetchToys();
	};
	const assignToy = async (childId: number, toyId: number) => {
        await fetch(`${baseUrl}/children/${childId}/toys/${toyId}`, {
            method: 'POST'
        });
        await fetchChildren();
    };
	const removeToyFromChild = async (childId: number, toyId: number) => {
		await fetch(`${baseUrl}/toyToChild/${childId}/${toyId}`, {
			method: 'DELETE'
		});
		await fetchToyToChild();
	};

	useEffect(() => {
		fetchChildren();
		fetchToys();
		fetchToyToChild();
	}, []);

	return (
		<DataContext.Provider value={{
			children: childrenList,
			toys,
			toyToChild,
			fetchChildren,
			fetchToys,
			fetchToyToChild,
			addToy,
			deleteToy,
			assignToy,
			removeToyFromChild
		}}>
			{children}
		</DataContext.Provider>
	);
};

export function useDataContext() {
	const ctx = useContext(DataContext);
	if (!ctx) throw new Error('useDataContext must be used within a DataProvider');
	return ctx;
}