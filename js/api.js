const api = axios.create({
    baseURL: "https://dummyjson.com",
    timeout: 5000
});

async function getRecipes(){
   const response = await api.get("/recipes?limit=12");
    return response.data;
    
    
}


 async function rechercherRecettes(motCle){
   try{const response= await api.get("/recipes/search",{
    params :{
        q:motCle,
       
    }
   });
   return response.data;

   }catch(error){
    console.error(error);
    
   }
    
}

async function  postRecipes(nouvelleRecette){
    const response=await api.post("/recipes/add", nouvelleRecette);{
       
    }
    return response.data;
}


export{getRecipes,rechercherRecettes,postRecipes,deleteRecepes};
export default api;

async function deleteRecepes(id) {
    const response =await api.delete(`recipes/${id}/`)
    return response.data
    
}
