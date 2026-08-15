export const insuranceOverview = {
  potentialClaims: '2.8 Lakh Farmers',
  totalEstimatedClaimValue: '₹1,240 Crores',
  damageVerifiedPercentage: 61,
  pendingVerificationPercentage: 39,
  interimDisbursalTriggered: '₹310 Crores (25% on-account)',
  pmfbyIntegrationStatus: 'LIVE SATELLITE ASSESSMENT ACTIVE',
  remoteSensingPlatform: 'ISRO RISAT-1A SAR & Sentinel-2 Optical',
  totalEnrolledHectares: '4.8 Lakh Ha',
  averageClaimPerFarmer: '₹44,280'
};

export const districtClaimDistribution = [
  { district: 'Nagaon', enrolledFarmers: 45000, claimsFiled: 42800, verifiedPercentage: 68, claimAmountCr: 215, highRiskCrop: 'Sali Paddy' },
  { district: 'Barpeta', enrolledFarmers: 36000, claimsFiled: 34500, verifiedPercentage: 64, claimAmountCr: 172, highRiskCrop: 'Vegetables & Paddy' },
  { district: 'Morigaon', enrolledFarmers: 31000, claimsFiled: 29800, verifiedPercentage: 62, claimAmountCr: 154, highRiskCrop: 'Mustard & Paddy' },
  { district: 'Darrang', enrolledFarmers: 28000, claimsFiled: 26900, verifiedPercentage: 58, claimAmountCr: 138, highRiskCrop: 'Sali Paddy' },
  { district: 'Dhubri', enrolledFarmers: 26000, claimsFiled: 24200, verifiedPercentage: 55, claimAmountCr: 118, highRiskCrop: 'Jute & Pulses' },
  { district: 'Golaghat', enrolledFarmers: 21000, claimsFiled: 19800, verifiedPercentage: 70, claimAmountCr: 98, highRiskCrop: 'Tea & Paddy' },
  { district: 'Cachar', enrolledFarmers: 19000, claimsFiled: 17600, verifiedPercentage: 52, claimAmountCr: 86, highRiskCrop: 'Paddy & Veggies' },
  { district: 'Sonitpur', enrolledFarmers: 17500, claimsFiled: 16100, verifiedPercentage: 66, claimAmountCr: 78, highRiskCrop: 'Maize & Paddy' },
  { district: 'Lakhimpur', enrolledFarmers: 16000, claimsFiled: 14800, verifiedPercentage: 60, claimAmountCr: 71, highRiskCrop: 'Paddy' },
  { district: 'Kamrup Rural', enrolledFarmers: 14000, claimsFiled: 12900, verifiedPercentage: 75, claimAmountCr: 62, highRiskCrop: 'Vegetables' },
  { district: 'Jorhat', enrolledFarmers: 12500, claimsFiled: 11400, verifiedPercentage: 72, claimAmountCr: 54, highRiskCrop: 'Paddy & Pulses' },
  { district: 'Goalpara', enrolledFarmers: 12000, claimsFiled: 10800, verifiedPercentage: 59, claimAmountCr: 49, highRiskCrop: 'Banana & Paddy' }
];

export const claimStatusBreakdown = [
  { name: 'Satellite Verified (Auto-cleared)', value: 61, color: '#10b981' },
  { name: 'Drone Ground-truthing Required', value: 24, color: '#f59e0b' },
  { name: 'Physical Survey Escalation', value: 15, color: '#ef4444' }
];
