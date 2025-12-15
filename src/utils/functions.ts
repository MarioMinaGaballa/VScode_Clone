import type { IFile } from "../interfaces";

export const doesObjectExist = (arr :IFile[] ,id :string ) =>{
return arr.some(obj =>obj.id ===id)
}