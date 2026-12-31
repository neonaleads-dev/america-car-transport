"use client";

import React, { useState, useEffect, useId, useRef } from "react";
import { readLeadSource } from "@/components/analytics/LeadSourceTracker";
import { pageview } from "@vercel/analytics";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Flag, ArrowDownUp, Phone, Lock, CheckCircle2, Car, Calendar, Loader2, Plus, Trash2, X, User, Mail, AlertTriangle } from "lucide-react";

type Step = 1 | 2 | 3 | 4;

// Pickup timing choices. `value` is what the team reads in the CRM and email,
// so it stays in English on the Spanish form too. "date" opens the calendar.
const PICKUP_CHOICES = [
  { id: "asap", value: "As soon as possible", en: "As soon as possible", es: "Lo antes posible" },
  { id: "2weeks", value: "Within 2 weeks", en: "Within 2 weeks", es: "En 2 semanas" },
  { id: "unsure", value: "Not sure yet", en: "Not sure yet", es: "Aún no sé" },
  { id: "date", value: "", en: "Pick a date", es: "Elegir fecha" },
] as const;
type PickupChoice = (typeof PICKUP_CHOICES)[number]["id"];

interface LocationData {
  city: string;
  state: string;
  lat: number;
  lon: number;
}

interface Vehicle {
  id: number;
  year: string;
  make: string;
  model: string;
  condition: string;
}

function getDistanceMiles(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 3958.8;
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) * 
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}

// Trucks drive roads, not straight lines. Used only when the road-route
// lookup (/api/distance) is unavailable; measured average on ACT routes.
const ROAD_FACTOR = 1.15;

const TOP_MAKES = [
  "Acura", "Alfa Romeo", "Audi", "BMW", "Buick", "Cadillac", "Chevrolet", "Chrysler", 
  "Dodge", "FIAT", "Ford", "GMC", "Honda", "Hyundai", "INFINITI", "Jaguar", "Jeep", 
  "Kia", "Land Rover", "Lexus", "Lincoln", "Maserati", "Mazda", "Mercedes-Benz", 
  "MINI", "Mitsubishi", "Nissan", "Porsche", "Ram", "Subaru", "Tesla", "Toyota", 
  "Volkswagen", "Volvo"
];

const US_CITIES = [
  "New York, NY 10001", "Los Angeles, CA 90001", "Chicago, IL 60601", "Houston, TX 77001", 
  "Phoenix, AZ 85001", "Philadelphia, PA 19101", "San Antonio, TX 78201", "San Diego, CA 92101", 
  "Dallas, TX 75201", "San Jose, CA 95101", "Austin, TX 78701", "Jacksonville, FL 32201", 
  "Fort Worth, TX 76101", "Columbus, OH 43201", "Charlotte, NC 28201", "San Francisco, CA 94101", 
  "Indianapolis, IN 46201", "Seattle, WA 98101", "Denver, CO 80201", "Washington, DC 20001", 
  "Boston, MA 02101", "El Paso, TX 79901", "Nashville, TN 37201", "Detroit, MI 48201", 
  "Oklahoma City, OK 73101", "Portland, OR 97201", "Las Vegas, NV 89101", "Memphis, TN 38101", 
  "Louisville, KY 40201", "Baltimore, MD 21201", "Milwaukee, WI 53201", "Albuquerque, NM 87101", 
  "Tucson, AZ 85701", "Fresno, CA 93701", "Mesa, AZ 85201", "Sacramento, CA 95801", 
  "Atlanta, GA 30301", "Kansas City, MO 64101", "Colorado Springs, CO 80901", "Omaha, NE 68101", 
  "Raleigh, NC 27601", "Miami, FL 33101", "Long Beach, CA 90801", "Virginia Beach, VA 23450", 
  "Oakland, CA 94601", "Minneapolis, MN 55401", "Tulsa, OK 74101", "Tampa, FL 33601", 
  "Arlington, TX 76001", "New Orleans, LA 70112"
];

const YEARS = Array.from(new Array(47), (val, index) => new Date().getFullYear() + 1 - index);

interface QuoteCalculatorProps {
  lang?: "en" | "es";
}

export default function QuoteCalculator({ lang = "en" }: QuoteCalculatorProps) {
  const isEs = lang === "es";
  const [step, setStep] = useState<Step>(1);
  const [formData, setFormData] = useState({
    zipFrom: "",
    zipTo: "",
    transportType: "open",
    vehicles: [{ id: Date.now(), year: "", make: "", model: "", condition: "running" }],
    fullName: "",
    email: "",
    phone: "",
    pickupDate: "",
    consent: false,
  });

  const [locationFrom, setLocationFrom] = useState<LocationData | null>(null);
  const [locationTo, setLocationTo] = useState<LocationData | null>(null);
  const [loadingFrom, setLoadingFrom] = useState(false);
  const [loadingTo, setLoadingTo] = useState(false);
  const [routeMiles, setRouteMiles] = useState<{ miles: number; source: string } | null>(null);
  const [loadingMiles, setLoadingMiles] = useState(false);

  const inputRefFrom = useRef<HTMLInputElement>(null);
  const inputRefTo = useRef<HTMLInputElement>(null);
  const [showLocationError, setShowLocationError] = useState(false);
  const fieldId = useId();

  // Email is optional, so the phone number must be one the team can call back.
  const [phoneTouched, setPhoneTouched] = useState(false);
  const phoneComplete = formData.phone.replace(/\D/g, "").length >= 10;

  const [pickupChoice, setPickupChoice] = useState<PickupChoice | "">("");
  const [showEmail, setShowEmail] = useState(false);
  // Set when the visitor presses the button with something missing
  const [showVehicleError, setShowVehicleError] = useState(false);
  const [showContactError, setShowContactError] = useState(false);

  // Builds on the latest answers, so fields filled in the same instant (autofill, fast taps) all stay
  const updateForm = (patch: Partial<typeof formData>) => setFormData((prev) => ({ ...prev, ...patch }));

  const choosePickup = (id: PickupChoice, value: string) => {
    setPickupChoice(id);
    updateForm({ pickupDate: value });
  };

  // First thing still missing on each step: its message and the field to focus
  const badVehicle = formData.vehicles.find((v) => !v.year || !v.make.trim() || !v.model.trim());
  const vehicleProblem = !badVehicle ? null
    : !badVehicle.year ? { field: `year-${badVehicle.id}`, text: isEs ? "Seleccione el año del vehículo." : "Select the vehicle year." }
    : !badVehicle.make.trim() ? { field: `make-${badVehicle.id}`, text: isEs ? "Escriba la marca del vehículo." : "Enter the vehicle make." }
    : { field: `model-${badVehicle.id}`, text: isEs ? "Escriba el modelo del vehículo." : "Enter the vehicle model." };
  const contactProblem = !formData.fullName.trim() ? { field: "name", text: isEs ? "Escriba su nombre." : "Enter your name." }
    : !phoneComplete ? { field: "tel", text: isEs ? "Escriba los 10 dígitos de su teléfono." : "Enter all 10 digits of your phone number." }
    : !pickupChoice ? { field: "pickup-asap", text: isEs ? "Elija cuándo desea la recogida." : "Choose when you need pickup." }
    : !formData.pickupDate ? { field: "date", text: isEs ? "Elija la fecha de recogida." : "Pick your pickup date." }
    : !formData.consent ? { field: "consent", text: isEs ? "Marque la casilla para continuar." : "Please tick the box to continue." }
    : null;
  const focusField = (field: string) => document.getElementById(`${fieldId}-${field}`)?.focus();

  const handleVehicleNext = () => {
    if (vehicleProblem) {
      setShowVehicleError(true);
      focusField(vehicleProblem.field);
      return;
    }
    setShowVehicleError(false);
    handleNext();
  };

  const handleSubmit = () => {
    if (contactProblem) {
      setShowContactError(true);
      focusField(contactProblem.field);
      return;
    }
    setShowContactError(false);
    handleNext();
  };

  // Counts how far visitors get in the form, once per step, as virtual page views
  // in Vercel Analytics: /quote-step/<step>/<page>. Only the step name is sent,
  // never anything the visitor typed.
  const countedSteps = useRef<Set<string>>(new Set());
  const countStep = (name: "1-started" | "2-vehicle" | "3-contact") => {
    if (countedSteps.current.has(name)) return;
    countedSteps.current.add(name);
    try {
      const from = window.location.pathname === "/" ? "/home" : window.location.pathname;
      pageview({ route: `/quote-step/${name}`, path: `/quote-step/${name}${from}` });
    } catch {}
  };

  const hasFrom = formData.zipFrom.trim() !== "";
  const hasTo = formData.zipTo.trim() !== "";
  useEffect(() => {
    if (hasFrom || hasTo) countStep("1-started");
  }, [hasFrom, hasTo]);

  const handleLocationNext = () => {
    if (!hasFrom || !hasTo) {
      setShowLocationError(true);
      (hasFrom ? inputRefTo : inputRefFrom).current?.focus();
      return;
    }
    setShowLocationError(false);
    handleNext();
  };

  const [modelsCache, setModelsCache] = useState<Record<string, string[]>>({});
  const [fetchingModels, setFetchingModels] = useState<Record<string, boolean>>({});

  const extractZip = (str: string) => {
    const match = str.match(/\b\d{5}\b/);
    return match ? match[0] : str.replace(/\D/g, '').substring(0, 5);
  };

  useEffect(() => {
    const zip = extractZip(formData.zipFrom);
    if (zip.length === 5) {
      let ignore = false;
      setLoadingFrom(true);
      fetch(`https://api.zippopotam.us/us/${zip}`)
        .then((res) => {
          if (!res.ok) throw new Error("Invalid Zip");
          return res.json();
        })
        .then((data) => {
          if (ignore) return;
          const place = data.places[0];
          setLocationFrom({ 
            city: place["place name"], 
            state: place["state abbreviation"],
            lat: parseFloat(place.latitude),
            lon: parseFloat(place.longitude)
          });
        })
        .catch(() => { if (!ignore) setLocationFrom(null); })
        .finally(() => { if (!ignore) setLoadingFrom(false); });
      return () => { ignore = true; };
    } else {
      setLocationFrom(null);
    }
  }, [formData.zipFrom]);

  useEffect(() => {
    const zip = extractZip(formData.zipTo);
    if (zip.length === 5) {
      let ignore = false;
      setLoadingTo(true);
      fetch(`https://api.zippopotam.us/us/${zip}`)
        .then((res) => {
          if (!res.ok) throw new Error("Invalid Zip");
          return res.json();
        })
        .then((data) => {
          if (ignore) return;
          const place = data.places[0];
          setLocationTo({ 
            city: place["place name"], 
            state: place["state abbreviation"],
            lat: parseFloat(place.latitude),
            lon: parseFloat(place.longitude)
          });
        })
        .catch(() => { if (!ignore) setLocationTo(null); })
        .finally(() => { if (!ignore) setLoadingTo(false); });
      return () => { ignore = true; };
    } else {
      setLocationTo(null);
    }
  }, [formData.zipTo]);

  useEffect(() => {
    if (!locationFrom || !locationTo) {
      setRouteMiles(null);
      return;
    }
    let ignore = false;
    const fallback = {
      miles: Math.round(getDistanceMiles(locationFrom.lat, locationFrom.lon, locationTo.lat, locationTo.lon) * ROAD_FACTOR),
      source: "estimate",
    };
    setLoadingMiles(true);
    fetch(`/api/distance?from=${locationFrom.lat},${locationFrom.lon}&to=${locationTo.lat},${locationTo.lon}`)
      .then((res) => (res.ok ? res.json() : fallback))
      .then((data) => {
        if (!ignore) setRouteMiles(typeof data?.miles === "number" ? data : fallback);
      })
      .catch(() => { if (!ignore) setRouteMiles(fallback); })
      .finally(() => { if (!ignore) setLoadingMiles(false); });
    return () => { ignore = true; };
  }, [locationFrom, locationTo]);

  const fetchModels = async (make: string) => {
    if (!make || modelsCache[make] || fetchingModels[make]) return;

    setFetchingModels(prev => ({ ...prev, [make]: true }));
    try {
      const res = await fetch(`https://vpic.nhtsa.dot.gov/api/vehicles/getmodelsformake/${encodeURIComponent(make)}?format=json`);
      const data = await res.json();
      if (data && data.Results) {
        const modelNames = data.Results.map((r: any) => r.Model_Name);
        const uniqueModels = Array.from(new Set(modelNames)).sort() as string[];
        setModelsCache(prev => ({ ...prev, [make]: uniqueModels }));
      }
    } catch (error) {
      console.error("Failed to fetch models", error);
    } finally {
      setFetchingModels(prev => ({ ...prev, [make]: false }));
    }
  };

  const handleSwap = () => {
    setFormData((prev) => ({
      ...prev,
      zipFrom: prev.zipTo,
      zipTo: prev.zipFrom,
    }));
    const tempLoc = locationFrom;
    setLocationFrom(locationTo);
    setLocationTo(tempLoc);
  };

  const clearFrom = () => {
    setFormData(prev => ({ ...prev, zipFrom: "" }));
    setLocationFrom(null);
    if (inputRefFrom.current) inputRefFrom.current.focus();
  };

  const clearTo = () => {
    setFormData(prev => ({ ...prev, zipTo: "" }));
    setLocationTo(null);
    if (inputRefTo.current) inputRefTo.current.focus();
  };

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleNext = async () => {
    setSubmitError(null);
    if (step === 3) {
      setIsSubmitting(true);
      let distanceMiles = 0;
      if (locationFrom && locationTo) {
        distanceMiles = routeMiles?.miles
          ?? Math.round(getDistanceMiles(locationFrom.lat, locationFrom.lon, locationTo.lat, locationTo.lon) * ROAD_FACTOR);
      }
      try {
        const response = await fetch("/api/quote", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...formData,
            locationFrom,
            locationTo,
            distance: distanceMiles,
            sourcePage: window.location.pathname,
            leadSource: readLeadSource(),
          }),
        });
        const resData = await response.json();
        if (!response.ok || !resData.success) {
          setSubmitError(isEs ? "Error al enviar la cotización. Por favor intente de nuevo o llame al (530) 725-5383." : "We couldn't submit your quote. Please try again or call us at (530) 725-5383.");
          setIsSubmitting(false);
          return;
        }
        setStep(4);
        // Count successful quotes in Vercel Analytics (free plan has no custom
        // events, so we record a virtual page view). Path = page the quote came from.
        try {
          const from = window.location.pathname === "/" ? "/home" : window.location.pathname;
          pageview({ route: "/quote-submitted", path: `/quote-submitted${from}` });
        } catch {}
      } catch (err: any) {
        console.error("Error dispatching quote lead:", err);
        setSubmitError(isEs ? "Error de red. Intente nuevamente o llame al (530) 725-5383." : "Network error. Please try again or call us at (530) 725-5383.");
      } finally {
        setIsSubmitting(false);
      }
    } else {
      countStep(step === 1 ? "2-vehicle" : "3-contact");
      setStep((s) => Math.min(s + 1, 4) as Step);
    }
  };
  const handleBack = () => setStep((s) => Math.max(s - 1, 1) as Step);

  const addVehicle = () => {
    setFormData(prev => ({
      ...prev,
      vehicles: [...prev.vehicles, { id: Date.now(), year: "", make: "", model: "", condition: "running" }]
    }));
  };

  const removeVehicle = (id: number) => {
    if (formData.vehicles.length <= 1) return;
    setFormData(prev => ({
      ...prev,
      vehicles: prev.vehicles.filter(v => v.id !== id)
    }));
  };

  const updateVehicle = (id: number, field: keyof Vehicle, value: string) => {
    setFormData(prev => ({
      ...prev,
      vehicles: prev.vehicles.map(v => {
        if (v.id === id) {
          const updated = { ...v, [field]: value };
          if (field === 'make') {
            updated.model = "";
            fetchModels(value);
          }
          return updated;
        }
        return v;
      })
    }));
  };


  const slideVariants = {
    initial: { x: 20, opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: -20, opacity: 0 },
  };

  return (
    <div data-clarity-mask="true" className="w-full max-w-[500px] mx-auto bg-white rounded-lg shadow-[0_24px_60px_-20px_rgba(6,24,48,0.55)] overflow-hidden font-sans text-slate-800 flex flex-col relative z-20 border border-navy-900/10">
      
      <datalist id="us-cities">
        {US_CITIES.map(city => <option key={city} value={city} />)}
      </datalist>
      
      <datalist id="top-makes">
        {TOP_MAKES.map(make => <option key={make} value={make} />)}
      </datalist>

      {Object.entries(modelsCache).map(([make, models]) => (
        <datalist id={`models-${make}`} key={make}>
          {models.slice(0, 100).map(model => <option key={model} value={model} />)}
        </datalist>
      ))}

      {/* Top Header Section */}
      <div className="bg-paper px-4 py-3.5 md:px-6 md:py-5 border-b border-slate-200 flex justify-between items-center">
        <div>
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
            <span className="text-green-700 font-semibold text-xs sm:text-sm">
              {isEs ? "Cotización Instantánea — 30 Seg" : "Instant Quote — 30 Secs"}
            </span>
            <span className="bg-emerald-100 text-emerald-800 text-[10px] sm:text-[11px] font-bold px-1.5 sm:px-2 py-0.5 rounded-full border border-emerald-200">
              {isEs ? "Oferta En Línea: $25 DESC" : "Online Quote Promo: $25 OFF"}
            </span>
          </div>
          <h2 className="text-base sm:text-xl font-bold text-slate-900 tracking-tight">
            {isEs ? "Obtenga su Cotización Gratuita de Transporte" : "Get Your Free Car Shipping Quote"}
          </h2>
        </div>
        <a href="tel:5307255383" className="flex items-center gap-1.5 px-2.5 py-1.5 sm:px-3 bg-white border border-blue-200 text-blue-600 font-semibold text-xs sm:text-sm rounded-xl shadow-sm hover:bg-blue-50 transition-colors shrink-0">
          {isEs ? "Llamar" : "Call"} <Phone className="w-3.5 h-3.5" />
        </a>
      </div>

      <div className="px-4 py-4 md:px-6 md:py-6 flex-grow flex flex-col">
        {/* Step Tracker */}
        <div className="flex items-center justify-between mb-4 md:mb-6">
          <div className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${step === 1 ? 'border-blue-600 text-blue-600 bg-blue-50' : step > 1 ? 'border-green-500 bg-green-500 text-white' : 'border-slate-300 text-slate-400'}`}>
              {step > 1 ? <CheckCircle2 className="w-4 h-4" /> : <MapPin className="w-4 h-4" />}
            </div>
            <span className={`text-sm font-semibold ${step >= 1 ? 'text-blue-600' : 'text-slate-400'}`}>
              {isEs ? "Origen/Destino" : "Destination"}
            </span>
          </div>
          
          <div className={`flex-1 h-[2px] mx-2 ${step > 1 ? 'bg-blue-200' : 'bg-slate-100'}`}></div>
          
          <div className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${step === 2 ? 'border-blue-600 text-blue-600 bg-blue-50' : step > 2 ? 'border-green-500 bg-green-500 text-white' : 'border-slate-300 text-slate-400'}`}>
              {step > 2 ? <CheckCircle2 className="w-4 h-4" /> : <Car className="w-4 h-4" />}
            </div>
            <span className={`text-sm font-semibold hidden sm:block ${step >= 2 ? 'text-blue-600' : 'text-slate-400'}`}>
              {isEs ? "Vehículo" : "Vehicle"}
            </span>
          </div>
          
          <div className={`flex-1 h-[2px] mx-2 ${step > 2 ? 'bg-blue-200' : 'bg-slate-100'}`}></div>
          
          <div className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${step === 3 || step === 4 ? 'border-blue-600 text-blue-600 bg-blue-50' : 'border-slate-300 text-slate-400'}`}>
              <Calendar className="w-4 h-4" />
            </div>
            <span className={`text-sm font-semibold hidden sm:block ${step >= 3 ? 'text-blue-600' : 'text-slate-400'}`}>
              {isEs ? "Contacto" : "Date"}
            </span>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div key="step1" variants={slideVariants} initial="initial" animate="animate" exit="exit" className="flex flex-col flex-grow">
              <label className="text-slate-600 text-sm font-medium mb-2">
                {isEs ? "Ubicación de Recogida y Entrega" : "Pickup & Delivery Location"}
              </label>
              
              <div className="relative bg-paper border border-slate-200 rounded-xl mb-6">
                
                {/* Pickup Input */}
                <div className="relative border-b border-slate-200 flex items-center px-4 py-3 pr-14">
                  <MapPin className="w-5 h-5 text-slate-400 mr-3 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <input 
                      ref={inputRefFrom}
                      type="text" 
                      list="us-cities"
                      placeholder={isEs ? "Origen: ciudad o ZIP" : "City or ZIP code..."}
                      value={formData.zipFrom}
                      onChange={(e) => updateForm({ zipFrom: e.target.value })}
                      className="w-full bg-transparent text-slate-900 placeholder-slate-400 focus:outline-none font-semibold text-base"
                    />
                    {locationFrom && (
                      <div className="text-xs text-emerald-600 font-bold mt-0.5 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 shrink-0" /> {isEs ? "Verificado:" : "Verified:"} {locationFrom.city}, {locationFrom.state}
                      </div>
                    )}
                  </div>
                  {loadingFrom && <Loader2 className="w-4 h-4 text-blue-500 animate-spin ml-2 shrink-0" />}
                  {formData.zipFrom && !loadingFrom && (
                    <button
                      type="button"
                      onClick={clearFrom}
                      aria-label="Clear pickup location"
                      className="p-1 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors ml-1 shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Delivery Input */}
                <div className="relative flex items-center px-4 py-3 pr-14">
                  <Flag className="w-5 h-5 text-slate-400 mr-3 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <input 
                      ref={inputRefTo}
                      type="text" 
                      list="us-cities"
                      placeholder={isEs ? "Destino: ciudad o ZIP" : "City or ZIP code..."}
                      value={formData.zipTo}
                      onChange={(e) => updateForm({ zipTo: e.target.value })}
                      className="w-full bg-transparent text-slate-900 placeholder-slate-400 focus:outline-none font-semibold text-base"
                    />
                    {locationTo && (
                      <div className="text-xs text-emerald-600 font-bold mt-0.5 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 shrink-0" /> {isEs ? "Verificado:" : "Verified:"} {locationTo.city}, {locationTo.state}
                      </div>
                    )}
                  </div>
                  {loadingTo && <Loader2 className="w-4 h-4 text-blue-500 animate-spin ml-2 shrink-0" />}
                  {formData.zipTo && !loadingTo && (
                    <button
                      type="button"
                      onClick={clearTo}
                      aria-label="Clear delivery location"
                      className="p-1 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors ml-1 shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <button 
                  type="button"
                  onClick={handleSwap}
                  aria-label="Swap pickup and delivery locations"
                  className="absolute right-3 top-1/2 -translate-y-1/2 bg-white border border-slate-300 shadow-md rounded-xl p-2 hover:bg-blue-50 hover:border-blue-300 transition-all z-10 text-slate-700 hover:text-blue-600 active:scale-95 cursor-pointer"
                >
                  <ArrowDownUp className="w-4 h-4" />
                </button>
              </div>

              {(routeMiles || loadingMiles) && locationFrom && locationTo && (
                <p className="-mt-4 mb-5 text-sm text-slate-600 flex items-center gap-1.5" aria-live="polite">
                  <MapPin className="w-4 h-4 text-navy-700 shrink-0" aria-hidden="true" />
                  {loadingMiles || !routeMiles ? (
                    <span>{isEs ? "Calculando distancia por carretera..." : "Calculating road distance..."}</span>
                  ) : (
                    <span>
                      <strong className="text-navy-900 tabular">≈ {routeMiles.miles.toLocaleString("en-US")} {isEs ? "millas por carretera" : "road miles"}</strong>
                      {" · "}{locationFrom.city}, {locationFrom.state} → {locationTo.city}, {locationTo.state}
                    </span>
                  )}
                </p>
              )}

              {/* Transport Type */}
              <div className="flex justify-between items-center mb-4 bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                <div>
                  <label className="text-slate-900 font-bold text-sm block">{isEs ? "Tipo de Transporte *" : "Transport Type *"}</label>
                  <p className="text-xs text-slate-500 font-medium">
                    {formData.transportType === 'open' 
                      ? (isEs ? 'Transporte Abierto · Más Económico' : 'Open Carrier · Most Affordable') 
                      : (isEs ? 'Transporte Cerrado · Protección Máxima' : 'Enclosed Carrier · Premium Protection')}
                  </p>
                </div>
                <div className="w-[170px] shrink-0">
                  <div className="flex bg-slate-200/80 p-1 rounded-lg">
                    <button 
                      type="button"
                      onClick={() => updateForm({ transportType: "open" })}
                      className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-md text-xs font-bold transition-all ${formData.transportType === 'open' ? 'bg-navy-900 text-white shadow-sm' : 'text-slate-700 hover:text-slate-900'}`}
                    >
                      <Car className="w-3.5 h-3.5" /> {isEs ? "Abierto" : "Open"}
                    </button>
                    <button 
                      type="button"
                      onClick={() => updateForm({ transportType: "enclosed" })}
                      className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-md text-xs font-bold transition-all ${formData.transportType === 'enclosed' ? 'bg-navy-900 text-white shadow-sm' : 'text-slate-700 hover:text-slate-900'}`}
                    >
                      <Car className="w-3.5 h-3.5" /> {isEs ? "Cerrado" : "Closed"}
                    </button>
                  </div>
                </div>
              </div>

              {showLocationError && (!hasFrom || !hasTo) && (
                <div role="alert" className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 text-sm font-semibold flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" aria-hidden="true" />
                  <span>
                    {!hasFrom && !hasTo
                      ? (isEs ? "Escriba la ciudad o el código ZIP de origen y de destino." : "Enter your pickup and delivery city or ZIP code.")
                      : !hasFrom
                        ? (isEs ? "Escriba la ciudad o el código ZIP de origen." : "Enter your pickup city or ZIP code.")
                        : (isEs ? "Escriba la ciudad o el código ZIP de destino." : "Enter your delivery city or ZIP code.")}
                  </span>
                </div>
              )}

              <div className="mt-auto pt-4 md:pt-6">
                <button 
                  type="button"
                  onClick={handleLocationNext}
                  className="w-full bg-signal hover:bg-signal-700 text-white font-semibold py-3.5 md:py-4 rounded-xl flex items-center justify-center gap-2 text-base md:text-lg active:shadow-inner transition-all duration-200 cursor-pointer"
                >
                  {isEs ? "Detalles del Vehículo →" : "Vehicle Details →"}
                </button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="step2" variants={slideVariants} initial="initial" animate="animate" exit="exit" className="flex flex-col flex-grow">
              <label className="text-slate-600 text-sm font-medium mb-4">
                {isEs ? "¿Qué vehículo(s) va a transportar?" : "What vehicle(s) are you shipping?"}
              </label>
              
              <div className="space-y-6 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                {formData.vehicles.map((vehicle, index) => (
                  <div key={vehicle.id} className="relative bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
                    {formData.vehicles.length > 1 && (
                      <div className="flex justify-between items-center mb-3 pb-2 border-b border-slate-100">
                        <span className="text-sm font-bold text-slate-800">
                          {isEs ? `Vehículo ${index + 1}` : `Vehicle ${index + 1}`}
                        </span>
                        <button onClick={() => removeVehicle(vehicle.id)} className="text-slate-400 hover:text-red-500 transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                    
                    <div className="grid grid-cols-2 gap-3 mb-3">
                      <div>
                        <label htmlFor={`${fieldId}-year-${vehicle.id}`} className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-1 block">
                          {isEs ? "Año *" : "Year *"}
                        </label>
                        <select 
                          id={`${fieldId}-year-${vehicle.id}`}
                          value={vehicle.year} 
                          onChange={(e) => updateVehicle(vehicle.id, 'year', e.target.value)}
                          className="w-full bg-paper border border-slate-200 text-slate-800 rounded-lg px-3 py-2.5 focus:outline-none focus:border-blue-400 font-medium text-base sm:text-sm appearance-none cursor-pointer"
                        >
                          <option value="" disabled>{isEs ? "Seleccionar Año" : "Select Year"}</option>
                          {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
                        </select>
                      </div>
                      <div className="relative">
                        <label htmlFor={`${fieldId}-make-${vehicle.id}`} className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-1 block">
                          {isEs ? "Marca *" : "Make *"}
                        </label>
                        <input 
                          type="text" 
                          id={`${fieldId}-make-${vehicle.id}`}
                          list="top-makes"
                          placeholder={isEs ? "ej. BMW" : "e.g. BMW"}
                          value={vehicle.make} 
                          onChange={(e) => updateVehicle(vehicle.id, 'make', e.target.value)}
                          className="w-full bg-paper border border-slate-200 text-slate-800 rounded-lg px-3 py-2.5 focus:outline-none focus:border-blue-400 font-medium text-base sm:text-sm"
                        />
                        {fetchingModels[vehicle.make] && (
                          <Loader2 className="w-3 h-3 text-blue-500 animate-spin absolute right-3 top-9" />
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label htmlFor={`${fieldId}-model-${vehicle.id}`} className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-1 block">
                          {isEs ? "Modelo *" : "Model *"}
                        </label>
                        <input 
                          type="text" 
                          id={`${fieldId}-model-${vehicle.id}`}
                          list={modelsCache[vehicle.make] ? `models-${vehicle.make}` : undefined}
                          placeholder={vehicle.make && !modelsCache[vehicle.make] && !fetchingModels[vehicle.make] ? (isEs ? "Cargando..." : "Loading...") : (isEs ? "ej. X5" : "e.g. X5")}
                          value={vehicle.model} 
                          onChange={(e) => updateVehicle(vehicle.id, 'model', e.target.value)}
                          className="w-full bg-paper border border-slate-200 text-slate-800 rounded-lg px-3 py-2.5 focus:outline-none focus:border-blue-400 font-medium text-base sm:text-sm"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-1 block">
                          {isEs ? "Estado" : "Condition"}
                        </label>
                        <select 
                          value={vehicle.condition} 
                          onChange={(e) => updateVehicle(vehicle.id, 'condition', e.target.value)}
                          className="w-full bg-paper border border-slate-200 text-slate-800 rounded-lg px-3 py-2.5 focus:outline-none focus:border-blue-400 font-medium text-base sm:text-sm appearance-none cursor-pointer"
                        >
                          <option value="running">{isEs ? "En Funcionamiento" : "Running"}</option>
                          <option value="non-running">{isEs ? "Sin Funcionar" : "Non-Running"}</option>
                        </select>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button 
                onClick={addVehicle}
                className="mt-4 flex items-center justify-center gap-2 w-full py-3 border-2 border-dashed border-slate-200 rounded-xl text-blue-600 font-semibold hover:border-blue-300 hover:bg-blue-50 transition-all text-sm"
              >
                <Plus className="w-4 h-4" /> {isEs ? "+ Agregar Otro Vehículo" : "+ Add Another Vehicle"}
              </button>

              {showVehicleError && vehicleProblem && (
                <p role="alert" className="mt-3 text-sm font-semibold text-rose-700">{vehicleProblem.text}</p>
              )}

              <div className="mt-auto pt-4 flex gap-3">
                <button 
                  onClick={handleBack}
                  className="w-1/3 bg-slate-100 text-slate-700 font-bold py-3.5 rounded-xl flex items-center justify-center hover:bg-slate-200 transition-colors text-sm"
                >
                  {isEs ? "Atrás" : "Back"}
                </button>
                <button 
                  onClick={handleVehicleNext}
                  className="w-2/3 bg-signal hover:bg-signal-700 text-white font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 text-base cursor-pointer"
                >
                  {isEs ? "Datos de Contacto →" : "Contact Details →"}
                </button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div key="step3" variants={slideVariants} initial="initial" animate="animate" exit="exit" className="flex flex-col flex-grow">
              <div className="mb-4 rounded-xl border border-slate-200 bg-paper px-4 py-3">
                <p className="text-sm font-bold text-slate-900">{isEs ? "Último paso" : "Last step"}</p>
                <p className="mt-0.5 text-sm text-slate-600 break-words">
                  {locationFrom?.city || formData.zipFrom} → {locationTo?.city || formData.zipTo}
                  {" · "}
                  {formData.vehicles.map((v) => `${v.year} ${v.make} ${v.model}`).join(", ")}
                </p>
              </div>

              <div className="space-y-3">
                <div>
                  <label htmlFor={`${fieldId}-name`} className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">
                    {isEs ? "Nombre Completo *" : "Full Name *"}
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-3.5 w-5 h-5 text-slate-400" />
                    <input 
                      id={`${fieldId}-name`} name="name" autoComplete="name" type="text" placeholder={isEs ? "Juan Pérez" : "John Doe"}
                      value={formData.fullName} onChange={(e) => updateForm({ fullName: e.target.value })}
                      className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-blue-600 font-semibold text-slate-800 text-base sm:text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor={`${fieldId}-tel`} className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">
                    {isEs ? "Número de Teléfono *" : "Phone Number *"}
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-3.5 w-5 h-5 text-slate-400" />
                    <input 
                      id={`${fieldId}-tel`} name="tel" autoComplete="tel" onBlur={() => setPhoneTouched(true)} type="tel" placeholder="(555) 000-0000"
                      value={formData.phone} onChange={(e) => updateForm({ phone: e.target.value })}
                      className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-blue-600 font-semibold text-slate-800 text-base sm:text-sm"
                    />
                  </div>
                  {phoneTouched && formData.phone !== "" && !phoneComplete && !showContactError && (
                    <p role="alert" className="mt-1 text-xs font-semibold text-rose-700">
                      {isEs ? "Escriba los 10 dígitos de su teléfono." : "Enter all 10 digits of your phone number."}
                    </p>
                  )}
                </div>

                {showEmail ? (
                  <div>
                    <label htmlFor={`${fieldId}-email`} className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">
                      {isEs ? "Correo Electrónico (opcional)" : "Email Address (optional)"}
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-3.5 w-5 h-5 text-slate-400" />
                      <input 
                        id={`${fieldId}-email`} name="email" autoComplete="email" type="email" autoFocus placeholder={isEs ? "juan@ejemplo.com" : "john@example.com"}
                        value={formData.email} onChange={(e) => updateForm({ email: e.target.value })}
                        className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-blue-600 font-semibold text-slate-800 text-base sm:text-sm"
                      />
                    </div>
                  </div>
                ) : (
                  <button type="button" onClick={() => setShowEmail(true)} className="py-1.5 text-sm font-semibold text-blue-700 hover:underline">
                    {isEs ? "+ Agregar correo (opcional)" : "+ Add email (optional)"}
                  </button>
                )}

                <fieldset>
                  <legend className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">
                    {isEs ? "¿Cuándo desea la recogida? *" : "When do you need pickup? *"}
                  </legend>
                  <div className="grid grid-cols-2 gap-2">
                    {PICKUP_CHOICES.map((c) => (
                      <button
                        key={c.id} id={`${fieldId}-pickup-${c.id}`} type="button" aria-pressed={pickupChoice === c.id}
                        onClick={() => choosePickup(c.id, c.value)}
                        className={`min-h-[46px] px-2 py-2 rounded-xl border text-sm font-semibold transition-colors ${pickupChoice === c.id ? "bg-navy-900 border-navy-900 text-white" : "bg-slate-50 border-slate-200 text-slate-800 hover:border-blue-600"}`}
                      >
                        {isEs ? c.es : c.en}
                      </button>
                    ))}
                  </div>
                  {pickupChoice === "date" && (
                    <div className="relative mt-2">
                      <Calendar className="absolute left-3.5 top-3.5 w-5 h-5 text-slate-400" />
                      <input 
                        id={`${fieldId}-date`} name="pickup-date" type="date" aria-label={isEs ? "Fecha de recogida" : "Pickup date"}
                        value={formData.pickupDate} onChange={(e) => updateForm({ pickupDate: e.target.value })}
                        className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-blue-600 font-semibold text-slate-800 text-base sm:text-sm cursor-pointer"
                      />
                    </div>
                  )}
                </fieldset>

                <div className="flex items-start gap-2.5 pt-1">
                  <input 
                    type="checkbox" 
                    id={`${fieldId}-consent`}
                    checked={formData.consent}
                    onChange={(e) => updateForm({ consent: e.target.checked })}
                    className="mt-1 w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500 cursor-pointer"
                  />
                  <label htmlFor={`${fieldId}-consent`} className="text-xs text-slate-500 leading-relaxed cursor-pointer">
                    {isEs 
                      ? "Al marcar esta casilla, confirmo que he leído y acepto los Términos y Condiciones y la Política de Privacidad. También doy mi consentimiento para recibir llamadas, SMS o correos electrónicos sobre mi solicitud de cotización."
                      : "By checking this box, I confirm that I have read and agree to the Terms & Conditions and Privacy Policy. I also consent to receive calls, SMS, or emails regarding my quote request so I can be provided with accurate pricing, carrier options, and updates about my vehicle shipment."}
                  </label>
                </div>
              </div>

              {showContactError && contactProblem && (
                <p role="alert" className="mt-3 text-sm font-semibold text-rose-700">{contactProblem.text}</p>
              )}

              {submitError && (
                <div className="mt-3 p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 text-xs font-semibold flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>{submitError}</span>
                </div>
              )}

              <div className="mt-auto pt-4 flex gap-3">
                <button 
                  onClick={handleBack}
                  className="w-1/3 bg-slate-100 text-slate-700 font-bold py-3.5 rounded-xl flex items-center justify-center hover:bg-slate-200 transition-colors text-sm"
                >
                  {isEs ? "Atrás" : "Back"}
                </button>
                <button 
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="w-2/3 bg-signal hover:bg-signal-700 text-white font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 text-base cursor-pointer disabled:opacity-75"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>{isEs ? "Enviando..." : "Submitting..."}</span>
                    </>
                  ) : (
                    isEs ? "Solicitar Cotización Gratuita →" : "Submit Request for Free Quote →"
                  )}
                </button>
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div key="step4" variants={slideVariants} initial="initial" animate="animate" exit="exit" className="flex flex-col flex-grow items-center justify-center text-center py-2">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-3 shadow-sm border border-emerald-200">
                <CheckCircle2 className="w-8 h-8 text-emerald-600" />
              </div>
              
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-2">
                {isEs ? "¡Solicitud Recibida!" : "Request Received!"}
              </h2>
              
              <p className="text-sm text-slate-700 font-medium mb-4 leading-relaxed max-w-sm px-2">
                {isEs 
                  ? "¡Muchas gracias! Hemos recibido su información. Nuestro equipo revisará su solicitud y se comunicará con usted a la brevedad con su cotización personalizada."
                  : "Thank you! We received your request. Our team will review your information and contact you with a personalized quote shortly."}
              </p>

              <div className="bg-paper border border-slate-200 rounded-2xl p-4 w-full mb-4 text-left space-y-2 text-xs text-slate-700 font-medium">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                  <span className="font-bold text-slate-500 uppercase tracking-wider text-[10px]">{isEs ? "Ruta Solicitada" : "Route Requested"}</span>
                  <span className="font-extrabold text-blue-700">{locationFrom?.city || formData.zipFrom} → {locationTo?.city || formData.zipTo}</span>
                </div>
                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                  <span className="font-bold text-slate-500 uppercase tracking-wider text-[10px]">{isEs ? "Vehículos" : "Vehicles"}</span>
                  <span className="font-bold text-slate-800">{formData.vehicles.map(v => `${v.year} ${v.make} ${v.model}`).join(", ")}</span>
                </div>
                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                  <span className="font-bold text-slate-500 uppercase tracking-wider text-[10px]">{isEs ? "Tipo de Transporte" : "Transport Type"}</span>
                  <span className="font-bold text-slate-800 capitalize">{formData.transportType} Transport</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-500 uppercase tracking-wider text-[10px]">{isEs ? "Información de Contacto" : "Contact Info"}</span>
                  <span className="font-bold text-slate-800">{formData.phone} ({formData.fullName})</span>
                </div>
              </div>

              <div className="w-full space-y-2 mb-3">
                <a href="tel:5307255383" className="w-full bg-signal hover:bg-signal-700 text-white font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 text-base transition-all">
                  <Phone className="w-4 h-4" /> {isEs ? "¿Asistencia Inmediata? Llame al (530) 725-5383" : "Need Immediate Assistance? Call (530) 725-5383"}
                </a>
              </div>

              <button onClick={() => {
                setStep(1);
                setFormData({
                  zipFrom: "", zipTo: "", transportType: "open",
                  vehicles: [{ id: Date.now(), year: "", make: "", model: "", condition: "running" }],
                  fullName: "", email: "", phone: "", pickupDate: "", consent: false
                });
                setPickupChoice("");
                setShowEmail(false);
                setPhoneTouched(false);
                setLocationFrom(null);
                setLocationTo(null);
              }} className="text-slate-400 hover:text-slate-600 text-xs font-bold transition-colors">
                {isEs ? "Enviar Otra Solicitud de Cotización" : "Submit Another Quote Request"}
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex items-center justify-center gap-2 text-slate-500 text-xs font-semibold mt-4 pt-3 border-t border-slate-100 text-center">
          <Lock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <span>{isEs ? "Tarifas Garantizadas · Sin Depósito Anticipado · Cotización 100% Gratis" : "Guaranteed Rates · Zero Upfront Deposit · 100% Free Quote"}</span>
        </div>
      </div>
    </div>
  );
}
