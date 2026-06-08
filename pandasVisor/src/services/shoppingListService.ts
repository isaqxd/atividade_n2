import {
    collection,
    query,
    where,
    getDocs,
    doc,
    getDoc,
    updateDoc,
    deleteDoc,
    arrayUnion,
} from 'firebase/firestore';
import { db } from './firebase';
import { ShoppingList } from '../types/ShoppingList';
import { ShoppingItem } from '../types/ShoppingItem';

/**
 * Busca todas as listas salvas de um usuário no Firestore.
 */
export async function getLists(userId: string): Promise<ShoppingList[]> {
    const q = query(
        collection(db, 'historico_lista'),
        where('userId', '==', userId),
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map(d => ({
        id: d.id,
        ...d.data(),
    })) as ShoppingList[];
}

/**
 * Busca uma lista específica pelo seu ID no Firestore.
 */
export async function getListById(listId: string): Promise<ShoppingList | null> {
    const docRef = doc(db, 'historico_lista', listId);
    const snapshot = await getDoc(docRef);
    if (!snapshot.exists()) return null;
    return { id: snapshot.id, ...snapshot.data() } as ShoppingList;
}

/**
 * Atualiza o campo `checked` de um item dentro de uma lista no Firestore.
 * Como o Firestore não suporta update de elemento de array por index diretamente,
 * substituímos o array completo de produtos com o item atualizado.
 */
// export async function updateListItem(
//     listId: string,
//     produtos: ShoppingItem[],
// ): Promise<void> {
//     const docRef = doc(db, 'historico_lista', listId);
//     await updateDoc(docRef, {
//         produtos,
//         updatedAt: new Date().toISOString(),
//     });
// }

/**
 * Remove uma lista do Firestore.
 */
export async function deleteListFromFirestore(listId: string): Promise<void> {
    const docRef = doc(db, 'historico_lista', listId);
    await deleteDoc(docRef);
}
