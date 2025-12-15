export interface IFile{
  filename : string,
  id:string
  isFolder : boolean,
  childern? : IFile[],
  content? :string
}


// ** Recursion return yourself when your condition not approved
 function fac(n:number):number{
  //** Base Case */
  if(n <= 1 ) return 1;

  return n * fac(n - 1);
}

console.log(fac(5)); 