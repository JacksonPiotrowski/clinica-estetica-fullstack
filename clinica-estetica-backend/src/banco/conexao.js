import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';

const CAMINHO = new URL('./clinica.db', import.meta.url);

export const db = new DatabaseSync(CAMINHO);

const schema = readFileSync(new URL('./schema.sql', import.meta.url), 'utf-8');
db.exec(schema);

console.log(`Banco conectado: ${CAMINHO}`);
