import { useState } from "react"
import type { IFile } from "../interfaces"

import RightArrowIcon from "./SVG/RightArrowIcon"
import BottomArrowIcon from "./SVG/BottomArrowIcon"
import RenderFileIcon from "./RenderFileIcon"
import { useDispatch, useSelector } from "react-redux"
import { addClickedFile, addOpenedFile } from "../app/features/fileTreeSlice"
import type { RootState } from "../app/store"
import { doesObjectExist } from "../utils/functions"


interface IProps {
  fileTree: IFile
}
// Recersive Component
const RecresiveComponents = ({ fileTree }: IProps) => {
  const { filename, isFolder, childern } = fileTree;
  const dispatch = useDispatch();
  const { openedFiles } = useSelector((state: RootState) => state.tree)

  const [isOpen, setIsOpen] = useState<boolean>(false);


  // **Handlers

  const toggle = () => setIsOpen(prev => !prev)
  const onFileClicked = () => {
    const exists = doesObjectExist(openedFiles, fileTree.id);
    dispatch(addClickedFile({ filename: filename, filecontent: fileTree.content, activeTabId: fileTree.id }))
    if (exists) return;
    dispatch(addOpenedFile([...openedFiles, fileTree]))
  }



  return (
    <div className="mb-2 ml-2 cursor-pointer" >
      <div className="flex items-center mb-1.5">

        {isFolder ?
          <div className="flex items-center" onClick={(toggle)}>

            <span className="mr-2">  {isOpen ? <BottomArrowIcon /> : <RightArrowIcon />}
            </span>
            <RenderFileIcon filename={filename} isFoloder={isFolder} isopen={isOpen} /> 
            <span className="ml-2">{filename}</span> </div>
          :

          <div className=" flex items-center mr-2" onClick={onFileClicked} >
            <RenderFileIcon filename={filename} isFoloder={isFolder} isopen={isOpen} />
            <span className="ml-2">{filename}</span>
          </div>

        }


      </div>
      {isOpen && childern &&
        childern?.map((file, idx) => {
          return <RecresiveComponents key={idx} fileTree={file} />
        })
      }
    </div>
  )
}

export default RecresiveComponents