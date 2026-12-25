export const types=["Reports","Bitstreams","Code","Data","Publications","Presentations","Other"]
export type Entry={digest?:string,id:string,title:string,name:string,category:string,description:string,size:number,date:string,visible:boolean,link:string}
export const partSize = 8*1024*1024
export const maxSize = 1024*1024*1024
