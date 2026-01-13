const plants = [
    { name: 'Rose', soil: 'Loamy', sunlight: 'Full sun', fertilizer: 'Organic compost', watering: 'Water every 2-3 days, keeping soil moist but not waterlogged.', wateringPeriod: '2 days' },
    { name: 'Daisy', soil: 'Well-drained', sunlight: 'Full sun', fertilizer: 'Balanced fertilizer', watering: 'Water when the top inch of soil is dry.', wateringPeriod: '3 days' },
    { name: 'Mimosa', soil: 'Well-drained', sunlight: 'Full sun to partial shade', fertilizer: 'Organic fertilizer', watering: 'Water regularly, keeping soil consistently moist.', wateringPeriod: '2 days' },
    { name: 'Periwinkle', soil: 'Moist, well-drained', sunlight: 'Partial shade', fertilizer: 'Balanced fertilizer', watering: 'Water every 2-3 days, allowing soil to dry out slightly between waterings.', wateringPeriod: '2 days' },
    { name: 'Jasmine', soil: 'Well-drained', sunlight: 'Full to partial sun', fertilizer: 'All-purpose fertilizer', watering: 'Water weekly, allowing soil to dry out slightly between waterings.', wateringPeriod: '7 days' },
    { name: 'Orchid', soil: 'Special orchid mix', sunlight: 'Indirect light', fertilizer: 'Orchid fertilizer', watering: 'Water weekly, using room temperature water and avoiding overwatering.', wateringPeriod: '7 days' },
    { name: 'Tulip', soil: 'Well-drained', sunlight: 'Full sun', fertilizer: 'Bulb fertilizer', watering: 'Water weekly, ensuring soil is evenly moist but not waterlogged.', wateringPeriod: '7 days' },
    { name: 'Sunflower', soil: 'Loamy', sunlight: 'Full sun', fertilizer: 'Balanced fertilizer', watering: 'Water deeply once a week, allowing soil to dry out between waterings.', wateringPeriod: '7 days' },
    { name: 'Lily', soil: 'Well-drained', sunlight: 'Partial shade', fertilizer: 'Balanced fertilizer', watering: 'Water when the top inch of soil is dry.', wateringPeriod: '4 days' },
    { name: 'Marigold', soil: 'Well-drained', sunlight: 'Full sun', fertilizer: 'Balanced fertilizer', watering: 'Water regularly, allowing soil to dry out between waterings.', wateringPeriod: '3 days' },
    { name: 'Lavender', soil: 'Well-drained', sunlight: 'Full sun', fertilizer: 'Minimal fertilizer', watering: 'Water sparingly, allowing soil to dry out between waterings.', wateringPeriod: '5 days' },
    { name: 'Chrysanthemum', soil: 'Well-drained', sunlight: 'Full sun', fertilizer: 'Balanced fertilizer', watering: 'Water every 2-3 days, keeping soil moist but not waterlogged.', wateringPeriod: '2 days' },
    { name: 'Aloe Vera', soil: 'Sandy', sunlight: 'Indirect sunlight', fertilizer: 'Cactus fertilizer', watering: 'Water every 3 weeks, allowing soil to dry out completely between waterings.', wateringPeriod: '21 days' },
    { name: 'Bamboo', soil: 'Moist', sunlight: 'Indirect sunlight', fertilizer: 'Balanced fertilizer', watering: 'Keep soil consistently moist, watering regularly.', wateringPeriod: '5 days' },
    { name: 'Begonia', soil: 'Well-drained', sunlight: 'Partial shade', fertilizer: 'Balanced fertilizer', watering: 'Water when the top inch of soil is dry.', wateringPeriod: '4 days' },
    { name: 'Cactus', soil: 'Sandy', sunlight: 'Full sun', fertilizer: 'Cactus fertilizer', watering: 'Water every 2-3 weeks, allowing soil to dry out completely between waterings.', wateringPeriod: '14 days' },
    { name: 'Fern', soil: 'Moist', sunlight: 'Indirect sunlight', fertilizer: 'Balanced fertilizer', watering: 'Keep soil consistently moist, watering regularly.', wateringPeriod: '3 days' },
    { name: 'Geranium', soil: 'Well-drained', sunlight: 'Full sun to partial shade', fertilizer: 'Balanced fertilizer', watering: 'Water when the top inch of soil is dry.', wateringPeriod: '4 days' },
    { name: 'Hibiscus', soil: 'Well-drained', sunlight: 'Full sun', fertilizer: 'Balanced fertilizer', watering: 'Water every 2-3 days, keeping soil moist but not waterlogged.', wateringPeriod: '2 days' },
    { name: 'Ivy', soil: 'Well-drained', sunlight: 'Partial shade', fertilizer: 'Balanced fertilizer', watering: 'Water regularly, allowing soil to dry out slightly between waterings.', wateringPeriod: '3 days' },
    { name: 'Mint', soil: 'Moist', sunlight: 'Full sun to partial shade', fertilizer: 'Balanced fertilizer', watering: 'Water regularly, keeping soil consistently moist.', wateringPeriod: '2 days' },
    { name: 'Peony', soil: 'Well-drained', sunlight: 'Full sun', fertilizer: 'Balanced fertilizer', watering: 'Water when the top inch of soil is dry.', wateringPeriod: '5 days' },
    { name: 'Petunia', soil: 'Well-drained', sunlight: 'Full sun', fertilizer: 'Balanced fertilizer', watering: 'Water regularly, allowing soil to dry out between waterings.', wateringPeriod: '3 days' },
    { name: 'Pothos', soil: 'Well-drained', sunlight: 'Indirect sunlight', fertilizer: 'Balanced fertilizer', watering: 'Water when the top inch of soil is dry.', wateringPeriod: '5 days' },
    { name: 'Succulent', soil: 'Sandy', sunlight: 'Full sun', fertilizer: 'Cactus fertilizer', watering: 'Water every 2-3 weeks, allowing soil to dry out completely between waterings.', wateringPeriod: '14 days' }
];

window.onload = () => {
    const plantSelect = document.getElementById('plantSelect');
    plants.forEach((plant, index) => {
        const option = document.createElement('option');
        option.value = index;
        option.text = plant.name;
        plantSelect.appendChild(option);
    });
};

function calculateNextWateringDate(period) {
  const periodInDays = parseInt(period.split(' ')[0]);
  const today = new Date();
  const nextWateringDate = new Date(today.setDate(today.getDate() + periodInDays));
  return nextWateringDate.toDateString();
}

function displayPlantInfo() {
    const plantSelect = document.getElementById('plantSelect');
    const plantIndex = plantSelect.value;
    const plantInfo = document.getElementById('plantInfo');

    if (plantIndex !== "") {
        const plant = plants[plantIndex];
        const nextWateringDate = calculateNextWateringDate(plant.wateringPeriod);
        plantInfo.innerHTML = `
            <div class="plant">
                <h2>${plant.name}</h2>
                <p><strong>Soil Type:</strong> ${plant.soil}</p>
                <p><strong>Sunlight Amount:</strong> ${plant.sunlight}</p>
                <p><strong>Fertilizer Type:</strong> ${plant.fertilizer}</p>
                <p><strong>Watering Schedule:</strong> ${plant.watering}</p>
                <p><strong>Next Watering Period:</strong> ${nextWateringDate}</p>
            </div>
        `;
    } else {
        plantInfo.innerHTML = '<p>Please select a plant to see its information.</p>';
    }
}
