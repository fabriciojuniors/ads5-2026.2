import { SQLiteDatabase } from "expo-sqlite";

export async function inicializarDb(db: SQLiteDatabase) {

    const sqlTabelaCarros = `
        CREATE TABLE IF NOT EXISTS carros(
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            modelo VARCHAR(120) NOT NULL,
            marca VARCHAR(120) NOT NULL,
            preco REAL NOT NULL,
            ano INTEGER NOT NULL,
            imagem_url TEXT
        );
    `

    await db.execAsync(sqlTabelaCarros);
}