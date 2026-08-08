import type { IPointer } from './types';

export class Pointer implements IPointer {
  private _address: number;
  private _memorySize: number;

  constructor(memorySize: number) {
    this._address = 0;
    this._memorySize = memorySize;
  }

  get address() {
    return this._address;
  }

  public next(): number {
    if (this._address + 1 >= this._memorySize) {
      this._address = 0;
      return this._address;
    }

    this._address += 1;
    return this._address;
  }

  public prev(): number {
    if (this._address - 1 < 0) {
      this._address = this._memorySize - 1;
      return this._address;
    }

    this._address -= 1;
    return this._address;
  }

  public move(address: number): void {
    if (address >= this._memorySize || address < 0) {
      throw new Error('Endereço fora da memoria');
    }

    this._address = address;
  }

  public reset(): number {
    this._address = 0;
    return 0;
  }
}
