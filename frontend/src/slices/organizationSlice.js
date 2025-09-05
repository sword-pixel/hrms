import { createSlice } from "@reduxjs/toolkit"; 
import { createAsyncThunk } from "@reduxjs/toolkit";
import httpRequest from "../../utils/httpRequest";



export const fetchAllOrganization = createAsyncThunk('/organization/getAll', async ()=>{
  try{    
      const response = await httpRequest({path:'/api/configure/picklist/organization/get',method:'get'});
      console.log(response);
      return response;
  }catch(error){
      console.log(error);
  }
});

export const createOrganization = createAsyncThunk('/organization/create',async(data)=>{
  try{
    const response = await httpRequest({path:'/api/configure/picklist/organization/create',method:'post',data});
    return response;
  }catch(error){

  }
})

export const updateOrganization = createAsyncThunk('/organization/update',async(data)=>{
  try{
    const {_id} = data;
    const response = await httpRequest({path:'/api/configure/picklist/organization/update',method:'put',data,params:_id});
    return response;
  }catch(error){

  }
})

export const deleteOrganization = createAsyncThunk('/department/delete',async(paramID)=>{
  try{
    const response = await httpRequest({path:'/api/configure/picklist/organization/deleterestore',method:'delete',params:paramID});
    return response;
  }catch(error){

  }
})


const initialState = {
  data : [],
  status : 'idle',
  error: null
}

const organizationSlice = createSlice({
  name:'organizationSlice',
  initialState,
  reducers:{},
  extraReducers:(builder)=>{
    builder.addCase(fetchAllOrganization.pending,(state,action)=>{
       state.status= 'pending'
    }).addCase(fetchAllOrganization.fulfilled,(state,action)=>{
      state.status= 'success';
       if(action.payload.success){
        state.data = action.payload.data;
        state.error = null;
       }else{
          state.error = action.payload.error;
       }
    }).addCase(fetchAllOrganization.rejected,(state,action)=>{
      
     
    }).addCase(createOrganization.pending,(state,action)=>{
          state.status= 'pending'
    }).addCase(createOrganization.fulfilled,(state,action)=>{
          state.status = "success";
          if(action.payload.success && Object.entries(action.payload.data).length > 0){
            const responseData = action['payload'].data;
            state.data.push(responseData);
            state.error = null;
        }else{
            state.error = action.payload.error;
       }
    }).addCase(createOrganization.rejected,(state,action)=>{
          state.status= 'failed'
    }).addCase(updateOrganization.pending,(state,action)=>{
      state.status= 'pending'
    }).addCase(updateOrganization.fulfilled,(state,action)=>{
        state.status= 'success';
        const responseData = action.payload.data
        if(action.payload.success && Object.entries(responseData).length > 0){
              state.data = state.data.map((value)=>(
                  value._id===responseData._id ? {...value,...responseData} : value
              ));
            state.error = null;
        }else{
          state.error = action.payload.error;
        }
    }).addCase(updateOrganization.rejected,(state,action)=>{
          state.status= 'failed'
    }).addCase(deleteOrganization.pending,(state,action)=>{
      state.status= 'pending'
    }).addCase(deleteOrganization.fulfilled,(state,action)=>{
        state.status= 'success'
        const responseData = action.payload.data
        console.log('slice response data',responseData);
        if(action.payload.success && Object.entries(responseData).length > 0){
              state.data = state.data.filter((value)=>(
                  value._id!==responseData._id
              ));
            state.error = null;
        }else{
          state.error = action.payload.error;
        }
    }).addCase(deleteOrganization.rejected,(state,action)=>{
      state.status= 'failed'
    });
    }
  });


export default organizationSlice.reducer;





































