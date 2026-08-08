import type { IMemory, IPointer } from './types';

export class Utils {
  public static isNullOrUndefined(value: any): value is undefined | null {
    return value === null || value === undefined;
  }

  public static print(memory: IMemory, pointer: IPointer): void {
    const cell = memory.memory[pointer.address];

    if (Utils.isNullOrUndefined(cell)) throw new Error('Celular corrompida');

    process.stdout.write(String.fromCharCode(cell));
  }
}
