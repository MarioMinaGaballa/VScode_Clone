import type { ReactNode } from "react";
import { Panel, PanelGroup, PanelResizeHandle } from "react-resizable-panels"

interface IProps {
  defaultLayout?: number[]
  leftPanel: ReactNode;
  rightPanel: ReactNode;
  showleftPanel?: boolean;

}


const ReSizeablePanel = ({ defaultLayout = [25, 75], leftPanel, rightPanel, showleftPanel }: IProps) => {
  const onLayout = (sizes: number[]) => {
    document.cookie = `react-resizable-panels:layout=${JSON.stringify(sizes)}`;
  };
  return (
    <PanelGroup direction="horizontal" onLayout={onLayout} autoSaveId="condition">
      {
        
          showleftPanel &&
          (<>
          <Panel defaultSize={defaultLayout[0]} collapsible>
            {leftPanel}
          </Panel>
          <PanelResizeHandle className="border-r-2 border-white/10" />
        </>)
      }
      <Panel defaultSize={defaultLayout[1]} >
        {rightPanel}
      </Panel>
    </PanelGroup>

  )
}

export default ReSizeablePanel