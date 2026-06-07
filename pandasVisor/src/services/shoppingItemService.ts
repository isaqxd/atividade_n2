import { addDoc, collection } from 'firebase/firestore';
import { db } from './firebase';
import { ShoppingItem } from '../types/ShoppingItem';
import { addItem } from '../services/sqlite';

export async function saveShoppingItemSqLite(item: ShoppingItem) {
    await addItem(
        item.nome,
        item.imageUrl ?? "",
        item.valorUnitario,
        item.quantidade,
        item.valorTotal
    )
}

export async function saveShoppingItemFirebase(item: ShoppingItem) {
    await addDoc(collection(db, 'shoppingItems'), item);
}