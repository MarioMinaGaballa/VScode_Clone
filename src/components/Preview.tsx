import { useSelector } from "react-redux"
import FileSyntaxHighlighters from "./FileSyntaxHighlighters"
import OpenedFilesBar from "./OpenedFilesBar"
import type { RootState } from "../app/store"
import WelocmeIcon from "./WelocmeIcon"




const Preview = () => {
  const { clickedFile, openedFiles } = useSelector((state: RootState) => state.tree)
  return (
    <>
      {openedFiles.length == 0 ?
        <WelocmeIcon />
        :
        <>
          <OpenedFilesBar />
          <FileSyntaxHighlighters content={clickedFile.filecontent} />
        </>

      }
    </>
  )
}

export default Preview