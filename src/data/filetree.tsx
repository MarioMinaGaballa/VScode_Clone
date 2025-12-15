import type { IFile } from "../interfaces";
import { v4 as uuidv4 } from 'uuid';

export const fileTree: IFile = {
  id: uuidv4(),
  filename: "VS Code Clone",
  isFolder: true,
  childern: [
    {
      id: uuidv4(),
      filename: "index.html",
      isFolder: false,
    },
    {
      id: uuidv4(),
      filename: "node_modules",
      isFolder: true,
    },
    {
      id: uuidv4(),
      filename: "public",
      isFolder: true,
      childern: [
        {
          id: uuidv4(),
          filename: "icons",
          isFolder: false,
        }
      ]
    },
    {
      id: uuidv4(),
      filename: "src",
      isFolder: true,
      childern: [
        {
          id: uuidv4(),
          filename: "components",
          isFolder: true,
          childern: [
            {
              id: uuidv4(),
              filename: "index.tsx",
              isFolder: false,
              content: "import React from 'react';\n\nconst Component = () => {\n  return <div>Hello, World!</div>;\n};\n\nexport default Component;"
            }
          ]
        }
      ]
    }
    ,
  ],
  content: ""
}