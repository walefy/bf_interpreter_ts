import { Eval } from './eval';
import { Memory } from './memory';
import { Pointer } from './pointer';
import { Utils } from './utils';
import fs from 'fs'

const memory = new Memory(30_000);
const pointer = new Pointer(memory.memorySize);

const bfPath = process.argv[2];
if (Utils.isNullOrUndefined(bfPath)) {
  console.error('Informe o caminho de um arquivo BF');
  process.exit(0);
}

const content = fs.readFileSync(bfPath);

Eval.exec(content, memory, pointer);
