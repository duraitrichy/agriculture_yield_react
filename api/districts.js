const DISTRICTS = [
  { id: 1,  district_name: 'Ariyalur' },
  { id: 2,  district_name: 'Chennai' },
  { id: 3,  district_name: 'Coimbatore' },
  { id: 4,  district_name: 'Cuddalore' },
  { id: 5,  district_name: 'Dharmapuri' },
  { id: 6,  district_name: 'Dindigul' },
  { id: 7,  district_name: 'Erode' },
  { id: 8,  district_name: 'Kanchipuram' },
  { id: 9,  district_name: 'Kanyakumari' },
  { id: 10, district_name: 'Karur' },
  { id: 11, district_name: 'Krishnagiri' },
  { id: 12, district_name: 'Madurai' },
  { id: 13, district_name: 'Nagapattinam' },
  { id: 14, district_name: 'Namakkal' },
  { id: 15, district_name: 'Nilgiris' },
  { id: 16, district_name: 'Perambalur' },
  { id: 17, district_name: 'Pudukkottai' },
  { id: 18, district_name: 'Ramanathapuram' },
  { id: 19, district_name: 'Salem' },
  { id: 20, district_name: 'Sivaganga' },
  { id: 21, district_name: 'Thanjavur' },
  { id: 22, district_name: 'Theni' },
  { id: 23, district_name: 'Thoothukudi' },
  { id: 24, district_name: 'Tiruchirappalli' },
  { id: 25, district_name: 'Tirunelveli' },
  { id: 26, district_name: 'Tiruppur' },
  { id: 27, district_name: 'Tiruvallur' },
  { id: 28, district_name: 'Tiruvannamalai' },
  { id: 29, district_name: 'Tiruvarur' },
  { id: 30, district_name: 'Vellore' },
  { id: 31, district_name: 'Viluppuram' },
  { id: 32, district_name: 'Virudhunagar' },
];

module.exports = (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.json(DISTRICTS);
};
