import type { IFile } from "../interfaces"
import RenderFileIcon from "./RenderFileIcon"
import CloseIcon from "./SVG/CloseIcon"
import { useDispatch, useSelector } from "react-redux"
import {  addClickedFile, addOpenedFile } from "../app/features/fileTreeSlice"
import type { RootState } from "../app/store"


interface IProps {
  file: IFile
}

const OpenFilesBarTab = ({ file }: IProps) => {
const dispatch = useDispatch();
const {openedFiles,clickedFile :{activeTabId},} =useSelector((state:RootState) => state.tree);

const onClick = () => {
  const { id ,filename , content} = file;
 dispatch(addClickedFile({filename: filename,filecontent : content  , activeTabId : id}))
}

const onRemove = (selectedid:string) => {
const filtred = openedFiles.filter(file => file.id !==selectedid)
const lastTab = filtred[filtred.length -1];

if(!lastTab){
  dispatch(addOpenedFile([]));
dispatch(addClickedFile({activeTabId:"",filecontent:"" , filename : ""}))

  return;
}
const {id,filename,content} = lastTab;
dispatch(addOpenedFile(filtred));
dispatch(addClickedFile({activeTabId:id,filecontent:content , filename : filename}))
console.log(filtred);
}


  return (
    <div className="flex items-center  p-2" onClick={onClick} style={{borderTop : file.id===activeTabId ? "2px solid #cf6ccf" : "2px solid transparent"}} >

      <RenderFileIcon filename={file.filename} />

      <li className="cursor-pointer  duration-300 flex justify-center w-fit mx-2 rounded-md">  {file.filename}</li>
      <span className="cursor-pointer hover:bg-[#64646473] duration-300 flex justify-center w-fit mx-2 rounded-md"
      onClick={(e)=>{
        e.stopPropagation();
        onRemove(file.id)
      }}
      >
        <CloseIcon />
        </span>
    </div>
  )
}

export default OpenFilesBarTab