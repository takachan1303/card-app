import { useState, useEffect } from 'react';

const STORAGE_KEY = 'key-people-data';

export function usePeople() {
    const [people, setPeople] = useState([]);
    const [loading, setLoading] = useState(true);

    // Initial load
    useEffect(() => {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            if (stored) {
                setPeople(JSON.parse(stored));
            }
        } catch (error) {
            console.error("Failed to load people data:", error);
        } finally {
            setLoading(false);
        }
    }, []);

    // Save whenever people change
    useEffect(() => {
        if (!loading) {
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(people));
            } catch (error) {
                console.error("Failed to save people data:", error);
            }
        }
    }, [people, loading]);

    const addPerson = (newPerson) => {
        setPeople((prev) => [newPerson, ...prev]);
    };

    const removePerson = (id) => {
        setPeople((prev) => prev.filter(p => p.id !== id));
    };

    const reorderPeople = (newPeople) => {
        setPeople(newPeople);
    };

    return {
        people,
        loading,
        addPerson,
        removePerson,
        reorderPeople
    };
}
