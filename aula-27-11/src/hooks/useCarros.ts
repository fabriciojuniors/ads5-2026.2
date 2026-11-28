import { Carro } from "@/app";
import { useSQLiteContext } from "expo-sqlite";

export function useCarros() {
    const db = useSQLiteContext();

    const criar = async (carro: Omit<Carro, "id">) => {
        const ps = await db.prepareAsync(`
            INSERT INTO carros(modelo, marca, ano, preco, imagem_url)
            VALUES (?,?,?,?,?);
        `);

        await ps.executeAsync([carro.modelo, carro.marca,
        carro.ano, carro.preco, carro.imagem_url]);
    }

    const excluir = async (id: number) => {
        const ps = await db.prepareAsync(`
            DELETE FROM carros WHERE id = ?
        `);

        await ps.executeAsync(id);
    }

    const carregar = async () => {
        return await db.getAllAsync<Carro>("SELECT * FROM carros;")
    }

    return {
        criar,
        excluir,
        carregar
    }
}