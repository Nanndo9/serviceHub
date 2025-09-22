export interface IBaseRepository<T> {
  findById(id: string): Promise<T | null>;
  save(entity: T): Promise<T>;
  update(id:string,updateData: Partial<T>): Promise<void>;
  delete(id: string): Promise<void>;
  findAll(): Promise<T[]>;
}