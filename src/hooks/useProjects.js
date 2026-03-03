import { useState, useEffect } from 'react';
import { collection, onSnapshot, doc, setDoc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase';

export function useProjects() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // projectsコレクションをリアルタイム購読
        const unsubscribe = onSnapshot(collection(db, 'projects'), (snapshot) => {
            const projectsData = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            setProjects(projectsData);
            setLoading(false);
        }, (error) => {
            console.error("Error fetching projects:", error);
            setLoading(false);
        });

        // アンマウント時に購読解除
        return () => unsubscribe();
    }, []);

    // プロジェクト情報の追加・更新（IDはプロジェクト名をそのまま使用）
    const saveProject = async (projectName, projectData) => {
        if (!projectName) return;

        try {
            // FirestoreではドキュメントIDにスラッシュなど特定文字を入れるとエラーになるため、適宜エンコードや置換を考慮するか、
            // 今回は projectName そのものをIDとして扱います。（被らない一意な文字列想定）
            const docRef = doc(db, 'projects', projectName);

            // setDoc（merge: true）を使うことで、文書が存在しなければ新規作成、存在すれば差分更新になります
            await setDoc(docRef, {
                ...projectData,
                updatedAt: new Date().toISOString()
            }, { merge: true });

        } catch (error) {
            console.error("Error saving project:", error);
            alert("プロジェクト情報の保存に失敗しました。");
            throw error;
        }
    };

    return { projects, loading, saveProject };
}
