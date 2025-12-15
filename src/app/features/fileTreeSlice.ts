import {createSlice, type PayloadAction} from '@reduxjs/toolkit';
import type { IFile } from '../../interfaces';


interface IClickedFile {
  filename : string;
  filecontent : string | undefined;
  activeTabId : string ;

}

interface IFileTreeState {
  openedFiles : IFile[];
  clickedFile : IClickedFile
}


const initialState : IFileTreeState = {
  openedFiles:[],
  clickedFile :{
    activeTabId : "",
    filename : "",
    filecontent :""
  },
}


const fileTreeSlice = createSlice({
  name :"tree",
  initialState,
  reducers: {
    addOpenedFile :(state ,action:PayloadAction<IFile[]>)=>{
      state.openedFiles = action.payload;
    },
    addClickedFile :(state,action:PayloadAction<IClickedFile>)=>{
      state.clickedFile = action.payload;
      
    },
    

}  
})

export const {addOpenedFile,addClickedFile} = fileTreeSlice.actions;

export default fileTreeSlice.reducer;