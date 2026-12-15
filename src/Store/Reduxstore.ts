import { createSlice } from '@reduxjs/toolkit'


const initialState = {
  data2: [
    { id: 1, status: 'Active', image: 'https://i.pravatar.cc/150?img=12' },
    { id: 2, status: 'Inactive', image: 'https://i.pravatar.cc/150?img=47' },
    { id: 3, status: 'Active', image: 'https://i.pravatar.cc/150?img=33' }
  ]
}

const CombinedRedux = createSlice({
  name: 'combined',
  initialState,
  reducers: {
  

    deleteRedux: (state, action) => {
      state.data2 = state.data2.filter((e) => e.id !== action.payload)
    },
    editredux:(state,action)=>{
        state.data2=state.data2.map((el) => {el.id==action.payload})
    }

  }
})

export const { deleteRedux} = CombinedRedux.actions

export default CombinedRedux.reducer