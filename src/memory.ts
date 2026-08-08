import type { IMemory } from './types';
import { Utils } from './utils';

export class Memory implements IMemory {
  private _memory: number[];
  private _memorySize: number;

  constructor(memorySize: number) {
    this._memorySize = memorySize;
    this._memory = new Array(memorySize).fill(0);
  }

  public insert(address: number, value: number): void {
    if (address >= this._memorySize || address < 0) {
      throw new Error('Endereço fora da memoria');
    }

    let nValue = value;
    if (nValue > 255) nValue = 0;
    if (nValue < 0) nValue = 255;

    this._memory[address] = nValue;    
  }

  public read(address: number): number {
    if (address >= this._memorySize || address < 0) {
      throw new Error('Endereço fora da memoria');
    }

    const value = this._memory[address];
    if(Utils.isNullOrUndefined(value)) {
      throw new Error('[NullValue] Memoria corrompida');
    }

    return value;
  }

  public insertLast(value: number): void {
    let nValue = value;

    if (nValue > 255) nValue = 0;
    if (nValue < 0) nValue = 255;

    this._memory[this._memorySize - 1] = nValue;
  }

  public increment(address: number): void {
    let nValue =  this.read(address) + 1;

    if (nValue > 255) nValue = 0;
    if (nValue < 0) nValue = 255;

    this._memory[address] = nValue;
  }

  public decrement(address: number): void {
    let nValue =  this.read(address) - 1;

    if (nValue > 255) nValue = 0;
    if (nValue < 0) nValue = 255;

    this._memory[address] = nValue;
  }

  get memory(): number[] {
    return [...this._memory];
  }

  get memorySize(): number {
    return this._memorySize;
  }
}
