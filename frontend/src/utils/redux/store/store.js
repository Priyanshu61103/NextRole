import { configureStore } from '@reduxjs/toolkit'
import hostReducer from '../slice/hostSlice/hostSlice'
import buttonReducer, { setButton } from '../slice/buttonSlice/buttonSlice'
import resumeReducer from '../slice/resumeSlice/resumeSlice'
import detailReducer from '../slice/detailSlice/detailSlice'
import profileTabReducer from "../slice/profileTabSlice/profileTabSlice"
import profileDataReducer from "../slice/profileDataSlice/profileDataSlice"
import filterButtonReducer from "../slice/filterButtonSlice/filterButtonSlice"
import resumeInputButtonReducer from '../slice/ResumeInputButtonSlice/resumeInputButtonSlice'
export const store = configureStore({
  reducer: {
    hostSwitch: hostReducer,
    button:buttonReducer,
    resumeInput:resumeReducer,
    details:detailReducer,
    profileTab:profileTabReducer,
    profileData:profileDataReducer,
    resumeInputButton:resumeInputButtonReducer,
    filterButton:filterButtonReducer
  },
})
