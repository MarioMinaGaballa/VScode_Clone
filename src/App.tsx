import OpenedFilesBar from "./components/OpenedFilesBar"
import Preview from "./components/Preview"
import RecresiveComponents from "./components/RecresiveComponent"
import ReSizeablePanel from "./components/ReSizeablePanel"
import { fileTree } from "./data/filetree"



function App() {
  return (
    <div>
      <div className="flex h-screen">
        <ReSizeablePanel
        showleftPanel={true}
          leftPanel={<div className="w-60 p-2">
            <RecresiveComponents fileTree={fileTree} />
          </div>}
          rightPanel={<Preview />} />
      </div>
    </div>
  )
}

export default App
