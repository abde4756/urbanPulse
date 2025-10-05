import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { Badge } from "./components/ui/badge";
import { Button } from "./components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./components/ui/dialog";
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  ScatterChart, 
  Scatter, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  RadialBarChart,
  RadialBar
} from 'recharts';
import { 
  Droplets, 
  Trees, 
  MapPin, 
  Satellite, 
  Wind, 
  Thermometer, 
  Building2, 
  Leaf, 
  TrendingUp, 
  Users, 
  Target,
  Lightbulb,
  DollarSign,
  Shield,
  Globe,
  Activity,
  Zap,
  Sun,
  Cloud,
  X,
  AlertTriangle,
  CheckCircle,
  Clock,
  Eye
} from 'lucide-react';

// Données urbaines simulées pour UrbanPulse - Maroc
const moroccanCitiesData = [
  { 
    city: 'Casablanca', 
    lat: 33.5731, 
    lng: -7.5898, 
    waterStability: 72, 
    greenIndex: 58, 
    urbanQuality: 75, 
    population: 3.36, 
    status: 'Stable',
    pm25: 38,
    temperature: 24,
    humidity: 65,
    heatIslands: 3,
    waterConsumption: 185,
    greenSpacePerCapita: 4.2,
    airQualityIndex: 68
  },
  { 
    city: 'Rabat', 
    lat: 34.0209, 
    lng: -6.8417, 
    waterStability: 85, 
    greenIndex: 68, 
    urbanQuality: 82, 
    population: 0.58, 
    status: 'Excellent',
    pm25: 28,
    temperature: 22,
    humidity: 72,
    heatIslands: 1,
    waterConsumption: 142,
    greenSpacePerCapita: 8.5,
    airQualityIndex: 82
  },
  { 
    city: 'Fès', 
    lat: 34.0181, 
    lng: -5.0078, 
    waterStability: 65, 
    greenIndex: 52, 
    urbanQuality: 69, 
    population: 1.11, 
    status: 'Bon',
    pm25: 42,
    temperature: 26,
    humidity: 58,
    heatIslands: 4,
    waterConsumption: 168,
    greenSpacePerCapita: 3.8,
    airQualityIndex: 61
  },
  { 
    city: 'Marrakech', 
    lat: 31.6295, 
    lng: -7.9811, 
    waterStability: 48, 
    greenIndex: 45, 
    urbanQuality: 61, 
    population: 0.93, 
    status: 'Critique',
    pm25: 52,
    temperature: 32,
    humidity: 35,
    heatIslands: 7,
    waterConsumption: 225,
    greenSpacePerCapita: 2.1,
    airQualityIndex: 45
  },
  { 
    city: 'Tanger', 
    lat: 35.7595, 
    lng: -5.8340, 
    waterStability: 78, 
    greenIndex: 63, 
    urbanQuality: 74, 
    population: 0.95, 
    status: 'Bon',
    pm25: 35,
    temperature: 21,
    humidity: 78,
    heatIslands: 2,
    waterConsumption: 158,
    greenSpacePerCapita: 6.2,
    airQualityIndex: 74
  },
  { 
    city: 'Agadir', 
    lat: 30.4278, 
    lng: -9.5981, 
    waterStability: 42, 
    greenIndex: 38, 
    urbanQuality: 58, 
    population: 0.42, 
    status: 'Critique',
    pm25: 48,
    temperature: 28,
    humidity: 45,
    heatIslands: 5,
    waterConsumption: 195,
    greenSpacePerCapita: 2.8,
    airQualityIndex: 52
  },
];

// Données détaillées par ville
const getCityAnalysis = (cityName: string) => {
  const cityData = moroccanCitiesData.find(city => city.city === cityName);
  if (!cityData) return null;

  const monthlyData = [
    { month: 'Jan', waterLevel: cityData.waterStability + 5, greenGrowth: cityData.greenIndex - 8, airQuality: cityData.airQualityIndex + 3 },
    { month: 'Fév', waterLevel: cityData.waterStability + 8, greenGrowth: cityData.greenIndex - 5, airQuality: cityData.airQualityIndex + 5 },
    { month: 'Mar', waterLevel: cityData.waterStability + 3, greenGrowth: cityData.greenIndex - 2, airQuality: cityData.airQualityIndex + 2 },
    { month: 'Avr', waterLevel: cityData.waterStability - 2, greenGrowth: cityData.greenIndex + 5, airQuality: cityData.airQualityIndex - 3 },
    { month: 'Mai', waterLevel: cityData.waterStability - 8, greenGrowth: cityData.greenIndex + 12, airQuality: cityData.airQualityIndex - 8 },
    { month: 'Jun', waterLevel: cityData.waterStability - 15, greenGrowth: cityData.greenIndex + 8, airQuality: cityData.airQualityIndex - 12 },
    { month: 'Jul', waterLevel: cityData.waterStability - 18, greenGrowth: cityData.greenIndex - 3, airQuality: cityData.airQualityIndex - 15 },
    { month: 'Aoû', waterLevel: cityData.waterStability - 12, greenGrowth: cityData.greenIndex - 8, airQuality: cityData.airQualityIndex - 10 },
    { month: 'Sep', waterLevel: cityData.waterStability - 5, greenGrowth: cityData.greenIndex + 2, airQuality: cityData.airQualityIndex - 5 },
    { month: 'Oct', waterLevel: cityData.waterStability + 2, greenGrowth: cityData.greenIndex + 8, airQuality: cityData.airQualityIndex + 2 },
    { month: 'Nov', waterLevel: cityData.waterStability + 8, greenGrowth: cityData.greenIndex + 5, airQuality: cityData.airQualityIndex + 8 },
    { month: 'Déc', waterLevel: cityData.waterStability + 12, greenGrowth: cityData.greenIndex - 2, airQuality: cityData.airQualityIndex + 10 },
  ];

  const districts = [
    { name: 'Centre-ville', greenCoverage: Math.max(5, cityData.greenIndex - 20), waterAccess: Math.min(95, cityData.waterStability + 10) },
    { name: 'Résidentiel', greenCoverage: cityData.greenIndex + 15, waterAccess: cityData.waterStability + 5 },
    { name: 'Industriel', greenCoverage: Math.max(2, cityData.greenIndex - 35), waterAccess: Math.max(30, cityData.waterStability - 15) },
    { name: 'Périphérie', greenCoverage: cityData.greenIndex + 8, waterAccess: Math.max(40, cityData.waterStability - 8) },
  ];

  const recommendations = [];
  if (cityData.waterStability < 60) {
    recommendations.push({
      type: 'urgent',
      title: 'Gestion hydrique critique',
      description: 'Implémenter un système de récupération d\'eau de pluie prioritaire',
      impact: 'Réduction de 30% du stress hydrique'
    });
  }
  if (cityData.greenIndex < 50) {
    recommendations.push({
      type: 'high',
      title: 'Déficit espaces verts',
      description: 'Créer des corridors verts et jardins verticaux en centre-ville',
      impact: '+15% couverture végétale en 2 ans'
    });
  }
  if (cityData.airQualityIndex < 65) {
    recommendations.push({
      type: 'medium',
      title: 'Qualité de l\'air',
      description: 'Zones piétonnes et transport électrique',
      impact: 'Réduction de 25% des particules PM2.5'
    });
  }

  // Données d'investissement spécifiques à la ville
  const investmentOpportunities = [
    {
      project: 'Système récupération eau de pluie',
      cost: Math.round((cityData.population * 1.2) * 100) / 100,
      roi: Math.max(120, 200 - cityData.waterStability),
      timeframe: '18 mois',
      impact: `+${Math.min(25, 80 - cityData.waterStability)}% efficacité hydrique`,
      priority: cityData.waterStability < 60 ? 'Haute' : 'Moyenne'
    },
    {
      project: 'Corridors verts urbains',
      cost: Math.round((cityData.population * 0.8) * 100) / 100,
      roi: Math.max(90, 150 - cityData.greenIndex),
      timeframe: '24 mois',
      impact: `+${Math.min(20, 70 - cityData.greenIndex)}% couverture végétale`,
      priority: cityData.greenIndex < 50 ? 'Haute' : 'Moyenne'
    },
    {
      project: 'Stations purification air',
      cost: Math.round((cityData.population * 1.5) * 100) / 100,
      roi: Math.max(80, 120 - cityData.airQualityIndex),
      timeframe: '12 mois',
      impact: `-${Math.min(30, cityData.pm25 - 20)}% particules PM2.5`,
      priority: cityData.airQualityIndex < 65 ? 'Haute' : 'Moyenne'
    }
  ];

  // Objectifs spécifiques à la ville
  const sustainabilityGoals = [
    {
      category: 'Eau',
      current: cityData.waterStability,
      target2025: Math.min(95, cityData.waterStability + 15),
      target2030: Math.min(98, cityData.waterStability + 28),
      actions: [
        'Installation récupération eau de pluie',
        'Optimisation réseau distribution',
        'Sensibilisation économies d\'eau'
      ]
    },
    {
      category: 'Espaces Verts',
      current: cityData.greenIndex,
      target2025: Math.min(85, cityData.greenIndex + 18),
      target2030: Math.min(90, cityData.greenIndex + 32),
      actions: [
        'Création parcs urbains',
        'Toitures et murs végétalisés',
        'Corridors écologiques'
      ]
    },
    {
      category: 'Qualité Air',
      current: cityData.airQualityIndex,
      target2025: Math.min(90, cityData.airQualityIndex + 12),
      target2030: Math.min(95, cityData.airQualityIndex + 25),
      actions: [
        'Transport électrique',
        'Zones piétonnes étendues',
        'Stations épuration air'
      ]
    }
  ];

  return {
    ...cityData,
    monthlyData,
    districts,
    recommendations,
    investmentOpportunities,
    sustainabilityGoals
  };
};

const waterManagementData = [
  { month: 'Jan', excedent: 15, deficit: -8, distribution: 85 },
  { month: 'Fév', excedent: 18, deficit: -5, distribution: 88 },
  { month: 'Mar', excedent: 12, deficit: -12, distribution: 82 },
  { month: 'Avr', excedent: 8, deficit: -18, distribution: 75 },
  { month: 'Mai', excedent: 5, deficit: -25, distribution: 68 },
  { month: 'Jun', excedent: 3, deficit: -32, distribution: 62 },
  { month: 'Jul', excedent: 2, deficit: -35, distribution: 58 },
  { month: 'Aoû', excedent: 4, deficit: -28, distribution: 65 },
  { month: 'Sep', excedent: 8, deficit: -22, distribution: 72 },
  { month: 'Oct', excedent: 12, deficit: -15, distribution: 78 },
  { month: 'Nov', excedent: 16, deficit: -10, distribution: 83 },
  { month: 'Déc', excedent: 20, deficit: -6, distribution: 87 },
];

const greenCoverageData = [
  { district: 'Centre-ville', current: 12, target: 25, co2Absorbed: 45 },
  { district: 'Quartier résidentiel', current: 35, target: 45, co2Absorbed: 125 },
  { district: 'Zone industrielle', current: 8, target: 20, co2Absorbed: 28 },
  { district: 'Périphérie', current: 28, target: 40, co2Absorbed: 98 },
  { district: 'Bord de mer', current: 42, target: 55, co2Absorbed: 165 },
];

const airQualityData = [
  { hour: '00h', pm25: 35, temperature: 18 },
  { hour: '04h', pm25: 28, temperature: 16 },
  { hour: '08h', pm25: 45, temperature: 22 },
  { hour: '12h', pm25: 38, temperature: 28 },
  { hour: '16h', pm25: 42, temperature: 31 },
  { hour: '20h', pm25: 39, temperature: 25 },
];

const sustainabilityTrends = [
  { year: '2020', waterEfficiency: 45, greenCoverage: 35, airQuality: 52 },
  { year: '2021', waterEfficiency: 52, greenCoverage: 38, airQuality: 58 },
  { year: '2022', waterEfficiency: 58, greenCoverage: 42, airQuality: 64 },
  { year: '2023', waterEfficiency: 67, greenCoverage: 48, airQuality: 69 },
  { year: '2024', waterEfficiency: 74, greenCoverage: 55, airQuality: 75 },
  { year: '2025', waterEfficiency: 78, greenCoverage: 62, airQuality: 78 },
];

const investmentProjects = [
  { name: 'Jardins verticaux', investment: 2.5, impact: 85, roi: 145 },
  { name: 'Récupération eau de pluie', investment: 4.2, impact: 92, roi: 180 },
  { name: 'Toitures végétalisées', investment: 3.8, impact: 78, roi: 165 },
  { name: 'Stations épuration', investment: 8.5, impact: 95, roi: 220 },
];

const sdgProgress = [
  { name: 'Eau propre', progress: 78, color: '#2563eb' },
  { name: 'Villes durables', progress: 65, color: '#10b981' },
  { name: 'Action climat', progress: 72, color: '#8b5cf6' },
  { name: 'Vie terrestre', progress: 58, color: '#f59e0b' },
];

export default function App() {
  const [selectedCity, setSelectedCity] = useState<string | null>(null);
  const [isAnalysisOpen, setIsAnalysisOpen] = useState(false);
  const [analysisTab, setAnalysisTab] = useState('overview');

  const handleCityClick = (cityName: string) => {
    setSelectedCity(cityName);
    setIsAnalysisOpen(true);
    setAnalysisTab('overview');
  };

  const cityAnalysis = selectedCity ? getCityAnalysis(selectedCity) : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <header className="urban-vibrancy border-b border-blue-100/40 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-green-600 rounded-2xl flex items-center justify-center shadow-lg relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-green-400/20 animate-pulse"></div>
                <Satellite className="w-7 h-7 text-white relative z-10" />
                <div className="absolute bottom-1 right-1 w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-700 to-green-700 bg-clip-text text-transparent tracking-tight">
                  UrbanPulse
                </h1>
                <p className="text-sm text-slate-600 font-medium">NASA Space Apps Challenge 2025</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="secondary" className="bg-blue-100/80 text-blue-800 border-blue-300/50 px-3 py-1.5 rounded-full">
                <Globe className="w-3 h-3 mr-1.5" />
                NASA Earthdata
              </Badge>
              <Button size="sm" className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white font-medium shadow-sm rounded-xl px-4">
                <MapPin className="w-4 h-4 mr-2" />
                Analyser ma ville
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <Tabs defaultValue="dashboard" className="space-y-8">
          <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:inline-grid urban-vibrancy p-1.5 rounded-2xl">
            <TabsTrigger value="dashboard" className="flex items-center gap-2 rounded-xl data-[state=active]:bg-blue-50 data-[state=active]:shadow-sm font-medium text-slate-700 data-[state=active]:text-blue-900">
              <Activity className="w-4 h-4" />
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="water" className="flex items-center gap-2 rounded-xl data-[state=active]:bg-blue-50 data-[state=active]:shadow-sm font-medium text-slate-700 data-[state=active]:text-blue-900">
              <Droplets className="w-4 h-4" />
              Gestion Eau
            </TabsTrigger>
            <TabsTrigger value="green" className="flex items-center gap-2 rounded-xl data-[state=active]:bg-blue-50 data-[state=active]:shadow-sm font-medium text-slate-700 data-[state=active]:text-green-900">
              <Trees className="w-4 h-4" />
              Espaces Verts
            </TabsTrigger>
            <TabsTrigger value="future" className="flex items-center gap-2 rounded-xl data-[state=active]:bg-blue-50 data-[state=active]:shadow-sm font-medium text-slate-700 data-[state=active]:text-purple-900">
              <TrendingUp className="w-4 h-4" />
              Prévisions
            </TabsTrigger>
            <TabsTrigger value="invest" className="flex items-center gap-2 rounded-xl data-[state=active]:bg-blue-50 data-[state=active]:shadow-sm font-medium text-slate-700 data-[state=active]:text-orange-900">
              <DollarSign className="w-4 h-4" />
              Investissement
            </TabsTrigger>
          </TabsList>

          {/* Global Dashboard */}
          <TabsContent value="dashboard" className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-700 to-green-700 bg-clip-text text-transparent mb-3">
                Centre de Contrôle Écologique
              </h2>
              <p className="text-slate-600 max-w-2xl mx-auto">
                Plateforme intelligente pour la gestion durable des ressources urbaines au Maroc, 
                alimentée par les données satellites NASA Earthdata, SEDAC et Copernicus GHSL.
              </p>
            </div>

            {/* Hero Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="urban-vibrancy rounded-3xl p-8 text-center shadow-sm bg-gradient-to-br from-blue-50 to-blue-100">
                <div className="w-16 h-16 mx-auto mb-4 bg-blue-500 rounded-2xl flex items-center justify-center">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <div className="text-4xl font-bold text-blue-700 mb-2">68%</div>
                <div className="font-semibold text-slate-800 mb-1">Stabilité Hydrique</div>
                <div className="text-sm text-slate-600">Moyenne nationale</div>
              </div>
              <div className="urban-vibrancy rounded-3xl p-8 text-center shadow-sm bg-gradient-to-br from-green-50 to-green-100">
                <div className="w-16 h-16 mx-auto mb-4 bg-green-500 rounded-2xl flex items-center justify-center">
                  <Leaf className="w-8 h-8 text-white" />
                </div>
                <div className="text-4xl font-bold text-green-700 mb-2">54%</div>
                <div className="font-semibold text-slate-800 mb-1">Indice de Verdure</div>
                <div className="text-sm text-slate-600">Couverture végétale urbaine</div>
              </div>
              <div className="urban-vibrancy rounded-3xl p-8 text-center shadow-sm bg-gradient-to-br from-purple-50 to-purple-100">
                <div className="w-16 h-16 mx-auto mb-4 bg-purple-500 rounded-2xl flex items-center justify-center">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <div className="text-4xl font-bold text-purple-700 mb-2">72%</div>
                <div className="font-semibold text-slate-800 mb-1">Qualité de Vie</div>
                <div className="text-sm text-slate-600">Indice composite urbain</div>
              </div>
            </div>

            {/* Interactive Map */}
            <Card className="urban-vibrancy border-blue-100/40 shadow-sm">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-3 text-slate-800 text-xl font-semibold">
                  <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-blue-600" />
                  </div>
                  Carte Interactive - Villes du Maroc
                </CardTitle>
                <CardDescription className="text-slate-600">
                  Surveillance satellitaire des conditions urbaines en temps réel
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {moroccanCitiesData.map((city, index) => (
                    <div 
                      key={index} 
                      onClick={() => handleCityClick(city.city)}
                      className="p-5 rounded-2xl border border-blue-100/50 bg-gradient-to-br from-white/80 to-blue-50/30 hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer group relative overflow-hidden"
                    >
                      <div className="absolute top-3 right-3">
                        <Eye className="w-4 h-4 text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h4 className="font-semibold text-slate-800 text-lg group-hover:text-blue-700 transition-colors">{city.city}</h4>
                          <p className="text-sm text-slate-500">{city.population}M habitants</p>
                        </div>
                        <div className={`px-3 py-1.5 rounded-full text-xs font-medium ${
                          city.status === 'Excellent' ? 'bg-green-100 text-green-800' :
                          city.status === 'Stable' || city.status === 'Bon' ? 'bg-blue-100 text-blue-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {city.status}
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-slate-600 flex items-center gap-2">
                            <Droplets className="w-4 h-4 text-blue-500" />
                            Eau
                          </span>
                          <div className="flex items-center gap-2">
                            <div className="w-20 h-2 bg-slate-200 rounded-full">
                              <div 
                                className="h-full bg-blue-500 rounded-full transition-all duration-500" 
                                style={{ width: `${city.waterStability}%` }}
                              ></div>
                            </div>
                            <span className="text-sm font-medium text-slate-700">{city.waterStability}%</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-slate-600 flex items-center gap-2">
                            <Trees className="w-4 h-4 text-green-500" />
                            Verdure
                          </span>
                          <div className="flex items-center gap-2">
                            <div className="w-20 h-2 bg-slate-200 rounded-full">
                              <div 
                                className="h-full bg-green-500 rounded-full transition-all duration-500" 
                                style={{ width: `${city.greenIndex}%` }}
                              ></div>
                            </div>
                            <span className="text-sm font-medium text-slate-700">{city.greenIndex}%</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-slate-600 flex items-center gap-2">
                            <Activity className="w-4 h-4 text-purple-500" />
                            Qualité
                          </span>
                          <span className="text-sm font-medium text-slate-700">{city.urbanQuality}/100</span>
                        </div>
                      </div>
                      <div className="absolute bottom-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="text-xs text-blue-600 font-medium flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          Cliquer pour analyser
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Water Management */}
          <TabsContent value="water" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="urban-vibrancy border-blue-100/40 shadow-sm">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-3 text-slate-800 text-lg font-semibold">
                    <div className="w-9 h-9 bg-blue-100 rounded-xl flex items-center justify-center">
                      <Droplets className="w-5 h-5 text-blue-600" />
                    </div>
                    Répartition Hydrique Intelligente
                  </CardTitle>
                  <CardDescription className="text-slate-600">
                    Flux d'eau entre zones excédentaires et déficitaires
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={waterManagementData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
                      <YAxis stroke="#64748b" fontSize={12} />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'rgba(255, 255, 255, 0.98)', 
                          border: '1px solid #e2e8f0',
                          borderRadius: '12px',
                          boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)'
                        }} 
                      />
                      <Area 
                        type="monotone" 
                        dataKey="excedent" 
                        stackId="1"
                        stroke="#3b82f6" 
                        fill="#dbeafe" 
                        strokeWidth={2}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="deficit" 
                        stackId="2"
                        stroke="#ef4444" 
                        fill="#fecaca" 
                        strokeWidth={2}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="urban-vibrancy border-blue-100/40 shadow-sm">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-3 text-slate-800 text-lg font-semibold">
                    <div className="w-9 h-9 bg-orange-100 rounded-xl flex items-center justify-center">
                      <Cloud className="w-5 h-5 text-orange-600" />
                    </div>
                    Prévisions Météo NASA
                  </CardTitle>
                  <CardDescription className="text-slate-600">
                    Données satellites en temps réel
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="flex items-center justify-between p-4 bg-blue-50 rounded-xl border border-blue-200">
                      <div className="flex items-center gap-3">
                        <Droplets className="w-6 h-6 text-blue-500" />
                        <div>
                          <div className="font-semibold text-blue-900">Précipitations</div>
                          <div className="text-sm text-blue-700">Prochaines 24h</div>
                        </div>
                      </div>
                      <div className="text-2xl font-bold text-blue-600">15mm</div>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-orange-50 rounded-xl border border-orange-200">
                      <div className="flex items-center gap-3">
                        <Thermometer className="w-6 h-6 text-orange-500" />
                        <div>
                          <div className="font-semibold text-orange-900">Température</div>
                          <div className="text-sm text-orange-700">Maximum aujourd'hui</div>
                        </div>
                      </div>
                      <div className="text-2xl font-bold text-orange-600">32°C</div>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-purple-50 rounded-xl border border-purple-200">
                      <div className="flex items-center gap-3">
                        <Wind className="w-6 h-6 text-purple-500" />
                        <div>
                          <div className="font-semibold text-purple-900">Évapotranspiration</div>
                          <div className="text-sm text-purple-700">Taux actuel</div>
                        </div>
                      </div>
                      <div className="text-2xl font-bold text-purple-600">4.2mm</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Water Risk Zones */}
            <Card className="urban-vibrancy border-blue-100/40 shadow-sm">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-3 text-slate-800 text-lg font-semibold">
                  <div className="w-9 h-9 bg-red-100 rounded-xl flex items-center justify-center">
                    <Shield className="w-5 h-5 text-red-600" />
                  </div>
                  Zones à Risque Hydrique
                </CardTitle>
                <CardDescription className="text-slate-600">
                  Cartographie des zones vulnérables (inondation/sécheresse)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="relative w-full h-64 bg-gradient-to-br from-blue-100 to-green-100 rounded-xl overflow-hidden">
                  <ImageWithFallback 
                    src="https://images.unsplash.com/photo-1758633995074-56c9990fdb9a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMGNpdHklMjB3YXRlciUyMG1hbmFnZW1lbnR8ZW58MXx8fHwxNzU5NjU1OTI2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Gestion urbaine de l'eau"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <h4 className="font-semibold text-lg">Vue Satellite - Bassins Hydrographiques</h4>
                    <p className="text-sm opacity-90">Analyse NASA Earthdata - Risques inondation</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Green Balance */}
          <TabsContent value="green" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="urban-vibrancy border-green-100/40 shadow-sm">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-3 text-slate-800 text-lg font-semibold">
                    <div className="w-9 h-9 bg-green-100 rounded-xl flex items-center justify-center">
                      <Trees className="w-5 h-5 text-green-600" />
                    </div>
                    Densité Végétale par Quartier
                  </CardTitle>
                  <CardDescription className="text-slate-600">
                    Couverture actuelle vs objectifs de reboisement
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={greenCoverageData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="district" stroke="#64748b" fontSize={10} />
                      <YAxis stroke="#64748b" fontSize={12} />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'rgba(255, 255, 255, 0.98)', 
                          border: '1px solid #e2e8f0',
                          borderRadius: '12px',
                          boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)'
                        }} 
                      />
                      <Bar 
                        dataKey="current" 
                        fill="#10b981"
                        radius={[4, 4, 0, 0]}
                        name="Actuel"
                      />
                      <Bar 
                        dataKey="target" 
                        fill="#34d399"
                        radius={[4, 4, 0, 0]}
                        opacity={0.6}
                        name="Objectif"
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="urban-vibrancy border-green-100/40 shadow-sm">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-3 text-slate-800 text-lg font-semibold">
                    <div className="w-9 h-9 bg-blue-100 rounded-xl flex items-center justify-center">
                      <Wind className="w-5 h-5 text-blue-600" />
                    </div>
                    Qualité de l'Air - Temps Réel
                  </CardTitle>
                  <CardDescription className="text-slate-600">
                    Particules PM2.5 et température urbaine
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={airQualityData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="hour" stroke="#64748b" fontSize={12} />
                      <YAxis yAxisId="left" stroke="#64748b" fontSize={12} />
                      <YAxis yAxisId="right" orientation="right" stroke="#64748b" fontSize={12} />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'rgba(255, 255, 255, 0.98)', 
                          border: '1px solid #e2e8f0',
                          borderRadius: '12px',
                          boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)'
                        }} 
                      />
                      <Line 
                        yAxisId="left"
                        type="monotone" 
                        dataKey="pm25" 
                        stroke="#8b5cf6" 
                        strokeWidth={3}
                        dot={{ fill: '#8b5cf6', strokeWidth: 2, r: 4 }}
                        name="PM2.5 (μg/m³)"
                      />
                      <Line 
                        yAxisId="right"
                        type="monotone" 
                        dataKey="temperature" 
                        stroke="#f59e0b" 
                        strokeWidth={3}
                        dot={{ fill: '#f59e0b', strokeWidth: 2, r: 4 }}
                        name="Température (°C)"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Green Recommendations */}
            <Card className="urban-vibrancy border-green-100/40 shadow-sm">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-3 text-slate-800 text-lg font-semibold">
                  <div className="w-9 h-9 bg-green-100 rounded-xl flex items-center justify-center">
                    <Lightbulb className="w-5 h-5 text-green-600" />
                  </div>
                  Recommandations IA pour Reboisement
                </CardTitle>
                <CardDescription className="text-slate-600">
                  Zones prioritaires identifiées par analyse satellite
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="relative w-full h-64 bg-gradient-to-br from-green-100 to-blue-100 rounded-xl overflow-hidden">
                  <ImageWithFallback 
                    src="https://images.unsplash.com/photo-1714940234321-0afe5ab27ebf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMHVyYmFuJTIwc3BhY2VzJTIwYWVyaWFsfGVufDF8fHx8MTc1OTY1NTkyOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Espaces verts urbains vus du ciel"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <h4 className="font-semibold text-lg">Vue Aérienne - Potentiel de Verdissement</h4>
                    <p className="text-sm opacity-90">Analyse NDVI - Zones prioritaires pour plantation</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Future Insights */}
          <TabsContent value="future" className="space-y-6">
            <Card className="urban-vibrancy border-purple-100/40 shadow-sm">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-3 text-slate-800 text-lg font-semibold">
                  <div className="w-9 h-9 bg-purple-100 rounded-xl flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-purple-600" />
                  </div>
                  Tendances de Durabilité - Projection 5 ans
                </CardTitle>
                <CardDescription className="text-slate-600">
                  Évolution des indicateurs environnementaux urbains
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={sustainabilityTrends}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="year" stroke="#64748b" fontSize={12} />
                    <YAxis stroke="#64748b" fontSize={12} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'rgba(255, 255, 255, 0.98)', 
                        border: '1px solid #e2e8f0',
                        borderRadius: '12px',
                        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)'
                      }} 
                    />
                    <Line 
                      type="monotone" 
                      dataKey="waterEfficiency" 
                      stroke="#2563eb" 
                      strokeWidth={3}
                      dot={{ fill: '#2563eb', strokeWidth: 2, r: 5 }}
                      name="Efficacité Hydrique"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="greenCoverage" 
                      stroke="#10b981" 
                      strokeWidth={3}
                      dot={{ fill: '#10b981', strokeWidth: 2, r: 5 }}
                      name="Couverture Verte"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="airQuality" 
                      stroke="#8b5cf6" 
                      strokeWidth={3}
                      dot={{ fill: '#8b5cf6', strokeWidth: 2, r: 5 }}
                      name="Qualité de l'Air"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="urban-vibrancy border-blue-100/40 shadow-sm">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-3 text-slate-800 text-lg font-semibold">
                    <div className="w-9 h-9 bg-blue-100 rounded-xl flex items-center justify-center">
                      <Target className="w-5 h-5 text-blue-600" />
                    </div>
                    Objectifs de Développement Durable
                  </CardTitle>
                  <CardDescription className="text-slate-600">
                    Progression vers les ODD environnementaux
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <RadialBarChart cx="50%" cy="50%" innerRadius="10%" outerRadius="80%" data={sdgProgress}>
                      <RadialBar 
                        dataKey="progress" 
                        cornerRadius={10} 
                        fill="#8884d8" 
                      />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'rgba(255, 255, 255, 0.98)', 
                          border: '1px solid #e2e8f0',
                          borderRadius: '12px',
                          boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)'
                        }} 
                      />
                    </RadialBarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="urban-vibrancy border-green-100/40 shadow-sm">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-3 text-slate-800 text-lg font-semibold">
                    <div className="w-9 h-9 bg-green-100 rounded-xl flex items-center justify-center">
                      <Zap className="w-5 h-5 text-green-600" />
                    </div>
                    Impact Sociétal Projeté
                  </CardTitle>
                  <CardDescription className="text-slate-600">
                    Bénéfices attendus des initiatives vertes
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                      <span className="text-sm font-medium text-green-800">Réduction CO₂</span>
                      <span className="text-lg font-bold text-green-600">-35%</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                      <span className="text-sm font-medium text-blue-800">Économies d'eau</span>
                      <span className="text-lg font-bold text-blue-600">+28%</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                      <span className="text-sm font-medium text-purple-800">Qualité de l'air</span>
                      <span className="text-lg font-bold text-purple-600">+42%</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                      <span className="text-sm font-medium text-orange-800">Température urbaine</span>
                      <span className="text-lg font-bold text-orange-600">-3°C</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Investment */}
          <TabsContent value="invest" className="space-y-6">
            <Card className="urban-vibrancy border-orange-100/40 shadow-sm">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-3 text-slate-800 text-lg font-semibold">
                  <div className="w-9 h-9 bg-orange-100 rounded-xl flex items-center justify-center">
                    <DollarSign className="w-5 h-5 text-orange-600" />
                  </div>
                  Projets d'Investissement Vert
                </CardTitle>
                <CardDescription className="text-slate-600">
                  ROI et impact environnemental des initiatives durables
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <ScatterChart data={investmentProjects}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis 
                      type="number" 
                      dataKey="investment" 
                      name="Investissement (M€)" 
                      stroke="#64748b" 
                      fontSize={12} 
                    />
                    <YAxis 
                      type="number" 
                      dataKey="roi" 
                      name="ROI (%)" 
                      stroke="#64748b" 
                      fontSize={12} 
                    />
                    <Tooltip 
                      cursor={{ strokeDasharray: '3 3' }}
                      contentStyle={{ 
                        backgroundColor: 'rgba(255, 255, 255, 0.98)', 
                        border: '1px solid #e2e8f0',
                        borderRadius: '12px',
                        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)'
                      }} 
                      formatter={(value, name, props) => [
                        `${value}${name === 'ROI (%)' ? '%' : 'M€'}`, 
                        name
                      ]}
                      labelFormatter={(label, payload) => payload[0]?.payload?.name || ''}
                    />
                    <Scatter 
                      dataKey="roi" 
                      fill="#f59e0b"
                      stroke="#f59e0b"
                      strokeWidth={2}
                    />
                  </ScatterChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="urban-vibrancy border-green-100/40 shadow-sm">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-3 text-slate-800 text-lg font-semibold">
                    <div className="w-9 h-9 bg-green-100 rounded-xl flex items-center justify-center">
                      <Building2 className="w-5 h-5 text-green-600" />
                    </div>
                    Entreprises Locales Engagées
                  </CardTitle>
                  <CardDescription className="text-slate-600">
                    Partenaires pour la transition écologique
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 border border-green-200 rounded-xl bg-green-50/50">
                      <h4 className="font-semibold text-green-800 mb-2">EcoTech Maroc</h4>
                      <p className="text-sm text-green-700 mb-3">Solutions de gestion intelligente de l'eau</p>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-xs text-green-600">12 projets actifs</span>
                      </div>
                    </div>
                    <div className="p-4 border border-blue-200 rounded-xl bg-blue-50/50">
                      <h4 className="font-semibold text-blue-800 mb-2">VertiGreen Solutions</h4>
                      <p className="text-sm text-blue-700 mb-3">Jardins verticaux et toitures végétalisées</p>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span className="text-xs text-blue-600">8 projets actifs</span>
                      </div>
                    </div>
                    <div className="p-4 border border-purple-200 rounded-xl bg-purple-50/50">
                      <h4 className="font-semibold text-purple-800 mb-2">AirPure Technologies</h4>
                      <p className="text-sm text-purple-700 mb-3">Purification naturelle de l'air urbain</p>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                        <span className="text-xs text-purple-600">5 projets actifs</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="urban-vibrancy border-blue-100/40 shadow-sm">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-3 text-slate-800 text-lg font-semibold">
                    <div className="w-9 h-9 bg-blue-100 rounded-xl flex items-center justify-center">
                      <Lightbulb className="w-5 h-5 text-blue-600" />
                    </div>
                    Opportunités de Partenariat
                  </CardTitle>
                  <CardDescription className="text-slate-600">
                    Rejoignez l'écosystème UrbanPulse
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <Button className="w-full bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white rounded-xl h-12">
                      <DollarSign className="w-4 h-4 mr-2" />
                      Proposer un Partenariat
                    </Button>
                    <div className="p-4 bg-gray-50 rounded-xl">
                      <h4 className="font-semibold text-gray-800 mb-2">Avantages Partenaires</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        <li>• Accès prioritaire aux données NASA</li>
                        <li>• Subventions gouvernementales</li>
                        <li>• Visibilité internationale</li>
                        <li>• Support technique UrbanPulse</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Global Footer Dashboard */}
        <div className="mt-12">
          <div className="text-center mb-8">
            <h2 className="text-xl font-semibold bg-gradient-to-r from-blue-700 to-green-700 bg-clip-text text-transparent mb-2">
              Surveillance Nationale en Temps Réel
            </h2>
            <p className="text-sm text-slate-600">Données satellites NASA Earthdata · SEDAC · Copernicus GHSL</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="urban-vibrancy rounded-2xl p-6 border border-blue-100/40 text-center shadow-sm">
              <div className="w-12 h-12 mx-auto mb-3 bg-blue-100 rounded-xl flex items-center justify-center">
                <Droplets className="w-6 h-6 text-blue-600" />
              </div>
              <div className="text-3xl font-bold text-blue-600 mb-1">68%</div>
              <div className="text-sm font-medium text-slate-800">Stabilité Hydrique</div>
              <div className="text-xs text-slate-600 mt-1">NASA SMAP</div>
            </div>
            <div className="urban-vibrancy rounded-2xl p-6 border border-green-100/40 text-center shadow-sm">
              <div className="w-12 h-12 mx-auto mb-3 bg-green-100 rounded-xl flex items-center justify-center">
                <Trees className="w-6 h-6 text-green-600" />
              </div>
              <div className="text-3xl font-bold text-green-600 mb-1">54%</div>
              <div className="text-sm font-medium text-slate-800">Couverture Végétale</div>
              <div className="text-xs text-slate-600 mt-1">MODIS NDVI</div>
            </div>
            <div className="urban-vibrancy rounded-2xl p-6 border border-purple-100/40 text-center shadow-sm">
              <div className="w-12 h-12 mx-auto mb-3 bg-purple-100 rounded-xl flex items-center justify-center">
                <Wind className="w-6 h-6 text-purple-600" />
              </div>
              <div className="text-3xl font-bold text-purple-600 mb-1">42μg</div>
              <div className="text-sm font-medium text-slate-800">Qualité de l'Air</div>
              <div className="text-xs text-slate-600 mt-1">PM2.5 Moyen</div>
            </div>
            <div className="urban-vibrancy rounded-2xl p-6 border border-orange-100/40 text-center shadow-sm">
              <div className="w-12 h-12 mx-auto mb-3 bg-orange-100 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-orange-600" />
              </div>
              <div className="text-3xl font-bold text-orange-600 mb-1">8.2M</div>
              <div className="text-sm font-medium text-slate-800">Population Surveillée</div>
              <div className="text-xs text-slate-600 mt-1">WorldPop Data</div>
            </div>
          </div>
        </div>

        {/* City Analysis Dialog */}
        <Dialog open={isAnalysisOpen} onOpenChange={setIsAnalysisOpen}>
          <DialogContent className="max-w-[95vw] w-full max-h-[95vh] overflow-hidden urban-vibrancy border-blue-100/40 p-0">
            <div className="flex flex-col h-full">
              {/* Header avec navigation */}
              <DialogHeader className="p-6 pb-4 border-b border-slate-200/50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-green-500 rounded-2xl flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-blue-700 to-green-700 bg-clip-text text-transparent">
                        {cityAnalysis?.city} - Centre de Contrôle
                      </DialogTitle>
                      <DialogDescription className="text-slate-600 mt-1">
                        Données satellites NASA Earthdata · Population: {cityAnalysis?.population}M habitants
                      </DialogDescription>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsAnalysisOpen(false)}
                    className="h-8 w-8 p-0 rounded-full"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>

                {/* Navigation Tabs */}
                <div className="flex items-center gap-2 mt-4">
                  <Button
                    variant={analysisTab === 'overview' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setAnalysisTab('overview')}
                    className="rounded-xl"
                  >
                    <Activity className="w-4 h-4 mr-2" />
                    Vue d'ensemble
                  </Button>
                  <Button
                    variant={analysisTab === 'investment' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setAnalysisTab('investment')}
                    className="rounded-xl"
                  >
                    <DollarSign className="w-4 h-4 mr-2" />
                    Plan Investissement
                  </Button>
                  <Button
                    variant={analysisTab === 'goals' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setAnalysisTab('goals')}
                    className="rounded-xl"
                  >
                    <Target className="w-4 h-4 mr-2" />
                    Objectifs Durabilité
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-xl ml-auto"
                  >
                    <Satellite className="w-4 h-4 mr-2" />
                    Surveillance Continue
                  </Button>
                </div>
              </DialogHeader>

              {/* Content Area */}
              <div className="flex-1 overflow-y-auto p-6">
                {cityAnalysis && (
                  <>
                    {/* Vue d'ensemble */}
                    {analysisTab === 'overview' && (
                      <div className="space-y-6">
                        {/* Key Metrics */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
                            <div className="flex items-center gap-3 mb-2">
                              <Droplets className="w-5 h-5 text-blue-600" />
                              <span className="text-sm font-medium text-blue-800">Stabilité Hydrique</span>
                            </div>
                            <div className="text-2xl font-bold text-blue-700">{cityAnalysis.waterStability}%</div>
                            <div className="text-xs text-blue-600 mt-1">Consommation: {cityAnalysis.waterConsumption}L/hab/jour</div>
                          </div>
                          <div className="p-4 bg-green-50 rounded-xl border border-green-200">
                            <div className="flex items-center gap-3 mb-2">
                              <Trees className="w-5 h-5 text-green-600" />
                              <span className="text-sm font-medium text-green-800">Indice Vert</span>
                            </div>
                            <div className="text-2xl font-bold text-green-700">{cityAnalysis.greenIndex}%</div>
                            <div className="text-xs text-green-600 mt-1">Espaces verts: {cityAnalysis.greenSpacePerCapita}m²/hab</div>
                          </div>
                          <div className="p-4 bg-purple-50 rounded-xl border border-purple-200">
                            <div className="flex items-center gap-3 mb-2">
                              <Wind className="w-5 h-5 text-purple-600" />
                              <span className="text-sm font-medium text-purple-800">Qualité Air</span>
                            </div>
                            <div className="text-2xl font-bold text-purple-700">{cityAnalysis.airQualityIndex}</div>
                            <div className="text-xs text-purple-600 mt-1">PM2.5: {cityAnalysis.pm25}μg/m³</div>
                          </div>
                          <div className="p-4 bg-orange-50 rounded-xl border border-orange-200">
                            <div className="flex items-center gap-3 mb-2">
                              <Thermometer className="w-5 h-5 text-orange-600" />
                              <span className="text-sm font-medium text-orange-800">Îlots Chaleur</span>
                            </div>
                            <div className="text-2xl font-bold text-orange-700">{cityAnalysis.heatIslands}</div>
                            <div className="text-xs text-orange-600 mt-1">Temp. moy: {cityAnalysis.temperature}°C</div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                          {/* Monthly Trends */}
                          <Card className="urban-vibrancy border-blue-100/40">
                            <CardHeader className="pb-4">
                              <CardTitle className="flex items-center gap-3 text-lg">
                                <TrendingUp className="w-5 h-5 text-blue-600" />
                                Tendances Mensuelles
                              </CardTitle>
                              <CardDescription>
                                Évolution des indicateurs sur 12 mois
                              </CardDescription>
                            </CardHeader>
                            <CardContent>
                              <ResponsiveContainer width="100%" height={250}>
                                <LineChart data={cityAnalysis.monthlyData}>
                                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                                  <XAxis dataKey="month" stroke="#64748b" fontSize={10} />
                                  <YAxis stroke="#64748b" fontSize={10} />
                                  <Tooltip 
                                    contentStyle={{ 
                                      backgroundColor: 'rgba(255, 255, 255, 0.98)', 
                                      border: '1px solid #e2e8f0',
                                      borderRadius: '12px',
                                      boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)'
                                    }} 
                                  />
                                  <Line 
                                    type="monotone" 
                                    dataKey="waterLevel" 
                                    stroke="#2563eb" 
                                    strokeWidth={2}
                                    dot={{ fill: '#2563eb', strokeWidth: 2, r: 3 }}
                                    name="Niveau Hydrique"
                                  />
                                  <Line 
                                    type="monotone" 
                                    dataKey="greenGrowth" 
                                    stroke="#10b981" 
                                    strokeWidth={2}
                                    dot={{ fill: '#10b981', strokeWidth: 2, r: 3 }}
                                    name="Croissance Verte"
                                  />
                                  <Line 
                                    type="monotone" 
                                    dataKey="airQuality" 
                                    stroke="#8b5cf6" 
                                    strokeWidth={2}
                                    dot={{ fill: '#8b5cf6', strokeWidth: 2, r: 3 }}
                                    name="Qualité Air"
                                  />
                                </LineChart>
                              </ResponsiveContainer>
                            </CardContent>
                          </Card>

                          {/* District Analysis */}
                          <Card className="urban-vibrancy border-green-100/40">
                            <CardHeader className="pb-4">
                              <CardTitle className="flex items-center gap-3 text-lg">
                                <Building2 className="w-5 h-5 text-green-600" />
                                Analyse par Quartier
                              </CardTitle>
                              <CardDescription>
                                Répartition des ressources urbaines
                              </CardDescription>
                            </CardHeader>
                            <CardContent>
                              <ResponsiveContainer width="100%" height={250}>
                                <BarChart data={cityAnalysis.districts}>
                                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                                  <XAxis dataKey="name" stroke="#64748b" fontSize={9} />
                                  <YAxis stroke="#64748b" fontSize={10} />
                                  <Tooltip 
                                    contentStyle={{ 
                                      backgroundColor: 'rgba(255, 255, 255, 0.98)', 
                                      border: '1px solid #e2e8f0',
                                      borderRadius: '12px',
                                      boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)'
                                    }} 
                                  />
                                  <Bar 
                                    dataKey="greenCoverage" 
                                    fill="#10b981"
                                    radius={[3, 3, 0, 0]}
                                    name="Couverture Verte (%)"
                                  />
                                  <Bar 
                                    dataKey="waterAccess" 
                                    fill="#2563eb"
                                    radius={[3, 3, 0, 0]}
                                    name="Accès Eau (%)"
                                  />
                                </BarChart>
                              </ResponsiveContainer>
                            </CardContent>
                          </Card>
                        </div>

                        {/* Recommendations */}
                        <Card className="urban-vibrancy border-orange-100/40">
                          <CardHeader className="pb-4">
                            <CardTitle className="flex items-center gap-3 text-lg">
                              <Lightbulb className="w-5 h-5 text-orange-600" />
                              Recommandations IA Prioritaires
                            </CardTitle>
                            <CardDescription>
                              Actions critiques identifiées pour {cityAnalysis.city}
                            </CardDescription>
                          </CardHeader>
                          <CardContent>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                              {cityAnalysis.recommendations.map((rec, index) => (
                                <div key={index} className={`p-4 rounded-xl border ${
                                  rec.type === 'urgent' ? 'bg-red-50 border-red-200' :
                                  rec.type === 'high' ? 'bg-orange-50 border-orange-200' :
                                  'bg-blue-50 border-blue-200'
                                }`}>
                                  <div className="flex items-start gap-3">
                                    <div className={`w-6 h-6 rounded-full flex items-center justify-center mt-0.5 ${
                                      rec.type === 'urgent' ? 'bg-red-500' :
                                      rec.type === 'high' ? 'bg-orange-500' :
                                      'bg-blue-500'
                                    }`}>
                                      {rec.type === 'urgent' ? 
                                        <AlertTriangle className="w-3 h-3 text-white" /> :
                                        rec.type === 'high' ?
                                        <Clock className="w-3 h-3 text-white" /> :
                                        <CheckCircle className="w-3 h-3 text-white" />
                                      }
                                    </div>
                                    <div className="flex-1">
                                      <h4 className={`font-semibold text-sm mb-1 ${
                                        rec.type === 'urgent' ? 'text-red-800' :
                                        rec.type === 'high' ? 'text-orange-800' :
                                        'text-blue-800'
                                      }`}>
                                        {rec.title}
                                      </h4>
                                      <p className={`text-xs mb-2 ${
                                        rec.type === 'urgent' ? 'text-red-700' :
                                        rec.type === 'high' ? 'text-orange-700' :
                                        'text-blue-700'
                                      }`}>
                                        {rec.description}
                                      </p>
                                      <div className={`text-xs font-medium ${
                                        rec.type === 'urgent' ? 'text-red-600' :
                                        rec.type === 'high' ? 'text-orange-600' :
                                        'text-blue-600'
                                      }`}>
                                        Impact: {rec.impact}
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    )}

                    {/* Plan d'Investissement */}
                    {analysisTab === 'investment' && (
                      <div className="space-y-6">
                        <div className="text-center mb-6">
                          <h3 className="text-xl font-bold text-slate-800 mb-2">Plan d'Investissement - {cityAnalysis.city}</h3>
                          <p className="text-slate-600">Opportunités d'investissement prioritaires basées sur l'analyse NASA</p>
                        </div>

                        {/* Investment Opportunities */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                          {cityAnalysis.investmentOpportunities.map((investment, index) => (
                            <Card key={index} className="urban-vibrancy border-blue-100/40 hover:shadow-lg transition-shadow">
                              <CardHeader className="pb-4">
                                <div className="flex items-center justify-between">
                                  <CardTitle className="text-lg">{investment.project}</CardTitle>
                                  <Badge variant={investment.priority === 'Haute' ? 'destructive' : 'secondary'}>
                                    {investment.priority}
                                  </Badge>
                                </div>
                              </CardHeader>
                              <CardContent>
                                <div className="space-y-4">
                                  <div className="flex items-center justify-between">
                                    <span className="text-sm text-slate-600">Investissement</span>
                                    <span className="font-bold text-blue-600">{investment.cost}M€</span>
                                  </div>
                                  <div className="flex items-center justify-between">
                                    <span className="text-sm text-slate-600">ROI estimé</span>
                                    <span className="font-bold text-green-600">{investment.roi}%</span>
                                  </div>
                                  <div className="flex items-center justify-between">
                                    <span className="text-sm text-slate-600">Délai</span>
                                    <span className="font-medium text-slate-700">{investment.timeframe}</span>
                                  </div>
                                  <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                                    <div className="text-xs font-medium text-green-800 mb-1">Impact Attendu</div>
                                    <div className="text-sm text-green-700">{investment.impact}</div>
                                  </div>
                                  <Button className="w-full bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white rounded-xl">
                                    Étudier le Projet
                                  </Button>
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                        </div>

                        {/* Investment Summary */}
                        <Card className="urban-vibrancy border-orange-100/40">
                          <CardHeader>
                            <CardTitle className="flex items-center gap-3">
                              <DollarSign className="w-5 h-5 text-orange-600" />
                              Résumé Financier - Investissement Total
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                              <div className="text-center p-4 bg-blue-50 rounded-xl">
                                <div className="text-2xl font-bold text-blue-600">
                                  {cityAnalysis.investmentOpportunities.reduce((sum, inv) => sum + inv.cost, 0).toFixed(1)}M€
                                </div>
                                <div className="text-sm text-blue-700 mt-1">Investissement Total</div>
                              </div>
                              <div className="text-center p-4 bg-green-50 rounded-xl">
                                <div className="text-2xl font-bold text-green-600">
                                  {Math.round(cityAnalysis.investmentOpportunities.reduce((sum, inv) => sum + inv.roi, 0) / cityAnalysis.investmentOpportunities.length)}%
                                </div>
                                <div className="text-sm text-green-700 mt-1">ROI Moyen</div>
                              </div>
                              <div className="text-center p-4 bg-purple-50 rounded-xl">
                                <div className="text-2xl font-bold text-purple-600">24</div>
                                <div className="text-sm text-purple-700 mt-1">Mois Moyens</div>
                              </div>
                              <div className="text-center p-4 bg-orange-50 rounded-xl">
                                <div className="text-2xl font-bold text-orange-600">3</div>
                                <div className="text-sm text-orange-700 mt-1">Projets Prioritaires</div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    )}

                    {/* Objectifs de Durabilité */}
                    {analysisTab === 'goals' && (
                      <div className="space-y-6">
                        <div className="text-center mb-6">
                          <h3 className="text-xl font-bold text-slate-800 mb-2">Objectifs de Durabilité - {cityAnalysis.city}</h3>
                          <p className="text-slate-600">Feuille de route vers une ville durable alignée avec les ODD</p>
                        </div>

                        {/* Goals Overview */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          {cityAnalysis.sustainabilityGoals.map((goal, index) => (
                            <Card key={index} className="urban-vibrancy border-blue-100/40">
                              <CardHeader className="pb-4">
                                <CardTitle className="flex items-center gap-3">
                                  {goal.category === 'Eau' && <Droplets className="w-5 h-5 text-blue-600" />}
                                  {goal.category === 'Espaces Verts' && <Trees className="w-5 h-5 text-green-600" />}
                                  {goal.category === 'Qualité Air' && <Wind className="w-5 h-5 text-purple-600" />}
                                  {goal.category}
                                </CardTitle>
                              </CardHeader>
                              <CardContent>
                                <div className="space-y-4">
                                  {/* Progress Bar */}
                                  <div>
                                    <div className="flex items-center justify-between mb-2">
                                      <span className="text-sm text-slate-600">Actuel</span>
                                      <span className="font-bold text-slate-700">{goal.current}%</span>
                                    </div>
                                    <div className="w-full h-2 bg-slate-200 rounded-full">
                                      <div 
                                        className={`h-full rounded-full ${
                                          goal.category === 'Eau' ? 'bg-blue-500' :
                                          goal.category === 'Espaces Verts' ? 'bg-green-500' :
                                          'bg-purple-500'
                                        }`}
                                        style={{ width: `${goal.current}%` }}
                                      ></div>
                                    </div>
                                  </div>

                                  {/* Targets */}
                                  <div className="space-y-3">
                                    <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                                      <span className="text-sm font-medium text-blue-800">Objectif 2025</span>
                                      <span className="font-bold text-blue-600">{goal.target2025}%</span>
                                    </div>
                                    <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                                      <span className="text-sm font-medium text-green-800">Objectif 2030</span>
                                      <span className="font-bold text-green-600">{goal.target2030}%</span>
                                    </div>
                                  </div>

                                  {/* Actions */}
                                  <div>
                                    <h4 className="text-sm font-medium text-slate-800 mb-2">Actions Prioritaires</h4>
                                    <div className="space-y-2">
                                      {goal.actions.map((action, actionIndex) => (
                                        <div key={actionIndex} className="flex items-center gap-2 text-xs text-slate-600">
                                          <CheckCircle className="w-3 h-3 text-green-500" />
                                          {action}
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                        </div>

                        {/* Timeline */}
                        <Card className="urban-vibrancy border-purple-100/40">
                          <CardHeader>
                            <CardTitle className="flex items-center gap-3">
                              <Target className="w-5 h-5 text-purple-600" />
                              Feuille de Route - Timeline 2024-2030
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-6">
                              <div className="relative">
                                <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-slate-300"></div>
                                
                                <div className="relative flex items-center gap-4 pb-6">
                                  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-bold">1</div>
                                  <div>
                                    <h4 className="font-semibold text-slate-800">2024-2025: Phase d'Urgence</h4>
                                    <p className="text-sm text-slate-600">Mise en place des systèmes de récupération d'eau et création des premiers corridors verts</p>
                                  </div>
                                </div>
                                
                                <div className="relative flex items-center gap-4 pb-6">
                                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white text-sm font-bold">2</div>
                                  <div>
                                    <h4 className="font-semibold text-slate-800">2025-2027: Expansion</h4>
                                    <p className="text-sm text-slate-600">Déploiement massif des solutions vertes et optimisation des réseaux urbains</p>
                                  </div>
                                </div>
                                
                                <div className="relative flex items-center gap-4">
                                  <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold">3</div>
                                  <div>
                                    <h4 className="font-semibold text-slate-800">2027-2030: Optimisation</h4>
                                    <p className="text-sm text-slate-600">Perfectionnement des systèmes et atteinte des objectifs de durabilité</p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}