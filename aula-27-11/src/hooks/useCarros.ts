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
            carro.ano, carro.valor_medio, carro.url_imagem]);
    }

    return {
        criar
    }
}