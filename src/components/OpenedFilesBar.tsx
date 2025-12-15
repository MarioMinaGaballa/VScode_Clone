import { useSelector } from "react-redux"
import type { RootState } from "../app/store"
import OpenedFilesBarTab from "./OpenFilesBarTab"



const OpenedFilesBar = () => {
  const { openedFiles } = useSelector((state: RootState) => state.tree)

  return (
    <div>
      <div className="flex items-center boder-b-[1px] border-[#ffffff1f]">
        {openedFiles.map((file) => (
          <OpenedFilesBarTab file={file} key={file.id} />
        ))}
      </div>
     </div>
  )
}

export default OpenedFilesBar