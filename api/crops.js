const CROPS = [
  { id: 1, crop_name: 'Rice' },
  { id: 2, crop_name: 'Sugar Cane' },
  { id: 3, crop_name: 'Banana' },
  { id: 4, crop_name: 'Ground Nut' },
  { id: 5, crop_name: 'Cotton' },
  { id: 6, crop_name: 'Sun Flower' },
];

module.exports = (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.json(CROPS);
};
