function prepareDeleteCard(plants, plantId) {
    return plants.findIndex(
        plant => plant.id === plantId
    );
}

export { prepareDeleteCard };