import { useState, useEffect } from 'react';
import { db } from '../firebase';
import {
    collection,
    addDoc,
    deleteDoc,
    doc,
    updateDoc,
    onSnapshot,
    query,
    orderBy,
    writeBatch
} from 'firebase/firestore';

export function usePeople() {
    const [people, setPeople] = useState([]);
    const [loading, setLoading] = useState(true);

    // Initial load & Realtime sync
    useEffect(() => {
        const q = query(collection(db, 'cards'), orderBy('order', 'asc'));

        const unsubscribe = onSnapshot(q, (querySnapshot) => {
            const peopleData = [];
            querySnapshot.forEach((doc) => {
                const data = doc.data();
                // FirestoreのドキュメントIDを確実に使用するように、data内のidプロパティ（あれば）を無視して doc.id を使用する
                const { id: oldId, ...restData } = data;
                peopleData.push({ ...restData, id: doc.id });
            });
            setPeople(peopleData);
            setLoading(false);
        }, (error) => {
            console.error("Failed to load people data from Firestore:", error);
            setLoading(false);
        });

        // Cleanup listener on unmount
        return () => unsubscribe();
    }, []);

    const addPerson = async (newPerson) => {
        try {
            // 現在のリストの長さを order にして末尾に追加
            const order = people.length;
            // newPersonにフロントエンド側で付与したidがある場合は除去して保存
            const { id, ...personDataToSave } = newPerson;
            await addDoc(collection(db, 'cards'), {
                ...personDataToSave,
                order: order,
                createdAt: new Date().toISOString()
            });
        } catch (error) {
            console.error("Error adding document: ", error);
            alert("追加に失敗しました: " + error.message);
        }
    };

    const removePerson = async (id) => {
        try {
            await deleteDoc(doc(db, 'cards', id));
        } catch (error) {
            console.error("Error removing document: ", error);
            alert("削除に失敗しました: " + error.message);
        }
    };

    const updatePerson = async (id, updatedData) => {
        try {
            const personRef = doc(db, 'cards', id);
            await updateDoc(personRef, updatedData);
        } catch (error) {
            console.error("Error updating document: ", error);
            alert("更新に失敗しました: " + error.message);
        }
    };

    const reorderPeople = async (newPeople) => {
        // UI上ですぐに反映させるためのOptimistic Update（楽観的UI更新）
        setPeople(newPeople);

        try {
            // Firestoreの一括更新（Batch）を使用して新しい並び順を保存
            const batch = writeBatch(db);
            newPeople.forEach((person, index) => {
                const personRef = doc(db, 'cards', person.id);
                batch.update(personRef, { order: index });
            });
            await batch.commit();
        } catch (error) {
            console.error("Error updating order: ", error);
            // エラー時は元の状態に戻す処理などが必要ですが、今回はSnapshotが自動で戻してくれます
        }
    };

    return {
        people,
        loading,
        addPerson,
        removePerson,
        updatePerson,
        reorderPeople
    };
}
