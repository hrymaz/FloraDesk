function deletePlant(event) {
  const card = event.currentTarget.closest(".plant-card");

 if(!card)return ; 

 const confermation = confirm("Voulez-vous vraiment supprimer cette plante ?")
  if(confermation){
     card.remove();
  }
}
