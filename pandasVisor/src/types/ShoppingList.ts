import { ShoppingItem } from './ShoppingItem';

export interface ShoppingList {
    id: string;
    name: string;
    userId: string;
    userEmail: string;
    dataCreate: string;
    valorTotalGeral: number;
    produtos: ShoppingItem[];
}
