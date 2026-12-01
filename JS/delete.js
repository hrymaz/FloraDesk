function deletePlant(event) {
  const card = event.currentTarget.closest(".plant-card");

  if (!card) return;

  const confirmation = confirm("Voulez-vous vraiment supprimer cette plante ?");

  if (confirmation) {
    card.remove();
  }
}
