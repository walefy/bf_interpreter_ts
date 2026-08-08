export interface IMemory {
  memory: number[];
  memorySize: number;
  read(address: number): number;
  insert(address: number, value: number): void;
  insertLast(value: number): void;
  increment(address: number): void;
  decrement(address: number): void;
}

export interface IPointer {
  address: number
  next(): number;
  prev(): number;
  reset(): number;
  move(address: number): void;
}
