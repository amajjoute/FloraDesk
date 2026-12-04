function prepareEditForm(plants, plantId) {
    const plant = plants.find(
        plant => plant.id === plantId
    );

    return (plant ?? null);
}

export { prepareEditForm };
