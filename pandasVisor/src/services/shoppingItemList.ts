import { addDoc, collection } from 'firebase/firestore';
import { db } from './firebase';
import { ShoppingItem } from '../types/ShoppingItem';

export async function saveFullList(
    userId: string,
    userEmail: string,
    itens: ShoppingItem[],
    valorTotal: number,
    name: string = 'Minha Lista',
) {
    const newListDoc = {
        name,
        userId,
        userEmail,
        dataCreate: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        valorTotalGeral: valorTotal,
        produtos: itens,
    };

    return await addDoc(collection(db, 'historico_lista'), newListDoc);
}