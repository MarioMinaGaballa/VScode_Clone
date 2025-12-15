import { extenstionIconPaths } from "../constant";
import IconImage from "./IconImage"
import FileIcon from "./SVG/File";

interface IProps {
  filename: string
  isFoloder?: boolean
  isopen?: boolean
}



const RenderFileIcon = ({ filename, isFoloder, isopen }: IProps) => {

  const extenstion = filename.split('.').pop()?.toLocaleLowerCase();
  if (extenstion && Object.prototype.hasOwnProperty.call(extenstionIconPaths, extenstion)) {
    const iconPath = isFoloder ? isopen ? `${extenstionIconPaths[extenstion]}-open.svg`
      : `${extenstionIconPaths[extenstion]}.svg`
      : `${extenstionIconPaths[extenstion]}.svg `
    return <IconImage src={iconPath} />
  }

  if (isFoloder && isopen) return <IconImage src="/public/icons/folder-default-open.svg" />
  if (isFoloder && !isopen) return <IconImage src="/public/icons/folder-default.svg" />

  return <FileIcon />
}

export default RenderFileIcon