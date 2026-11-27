import { inicializarDb } from "@/database/inicializar-db";
import { Stack } from "expo-router";
import { SQLiteProvider } from 'expo-sqlite';

export default function RootLayout() {
  return (
    <SQLiteProvider databaseName="carros" onInit={inicializarDb}>
      <Stack />
    </SQLiteProvider>
  );
}
