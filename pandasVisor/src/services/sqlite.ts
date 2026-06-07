import * as SQLite from "expo-sqlite";

let db: SQLite.SQLiteDatabase | null = null;

export async function getDatabase() {
    if (!db) {
        db = await SQLite.openDatabaseAsync("shopping.db");
    }
    return db;
}

export async function initializeDatabase() {
    try {
        const database = await getDatabase();

        // Deixando a query em uma única linha limpa para evitar erros de finalização de comando
        const createTableQuery = `CREATE TABLE IF NOT EXISTS shopping_items (id INTEGER PRIMARY KEY AUTOINCREMENT, nome TEXT NOT NULL, imageUrl TEXT, valorUnitario REAL NOT NULL, quantidade INTEGER NOT NULL, valorTotal REAL NOT NULL);`;
        
        await database.execAsync(createTableQuery);
        console.log("Banco de dados inicializado com sucesso!");
    } catch (error) {
        console.error("Erro detalhado ao inicializar o banco:", error);
        throw error; // Repassa o erro para o App.tsx saber
    }
}

export async function addItem(
    nome: string,
    imageUrl: string,
    valorUnitario: number,
    quantidade: number,
    valorTotal: number,
) {
    const database = await getDatabase();

    await database.runAsync(
        `INSERT INTO shopping_items (nome, imageUrl, valorUnitario, quantidade, valorTotal) VALUES (?, ?, ?, ?, ?);`,
        [nome, imageUrl, valorUnitario, quantidade, valorTotal]
    );
    
    console.log("Item adicionado com sucesso!");
}

export async function getItems() {
    const database = await getDatabase();
    return await database.getAllAsync(`SELECT * FROM shopping_items;`);
}

export async function deleteItem(id: number) {
    const database = await getDatabase();
    await database.runAsync(`DELETE FROM shopping_items WHERE id = ?;`, [id]);
}

export async function clearItems() {
    const database = await getDatabase();
    await database.runAsync(`DELETE FROM shopping_items;`);
}