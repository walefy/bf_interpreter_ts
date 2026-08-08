import type { IMemory, IPointer } from './types';
import { Utils } from './utils';

export class Eval {
  public static exec(buffer: Buffer, memory: IMemory, pointer: IPointer): void {
    const code = buffer.toString();
    const jumps = Eval.buildJumpMap(code);
    let i = 0;

    while (i < code.length) {
      switch (code[i]) {
        case '+':
          memory.increment(pointer.address);
          break;
        case '-':
          memory.decrement(pointer.address);
          break;
        case '>':
          pointer.next();
          break;
        case '<':
          pointer.prev();
          break;
        case '.':
          Utils.print(memory, pointer);
          break;
        case '[':
          if (memory.read(pointer.address) === 0) {
            i = jumps.get(i) ?? i;
          }
          break;
        case ']':
          if (memory.read(pointer.address) !== 0) {
            i = jumps.get(i) ?? i;
          }
          break;
        default:
          break;
      }
      i++;
    }
  }

  private static buildJumpMap(code: string): Map<number, number> {
    const map = new Map<number, number>();
    const stack: number[] = [];

    for (let i = 0; i < code.length; i++) {
      if (code[i] === '[') {
        stack.push(i);
      } else if (code[i] === ']') {
        const open = stack.pop();
        if (Utils.isNullOrUndefined(open)) throw new Error('] sem [ correspondente');
        map.set(open, i);
        map.set(i, open);
      }
    }

    if (stack.length > 0) throw new Error('[ sem ] correspondente');

    return map;
  }
}
