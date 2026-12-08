// import { useState } from 'react';
// import { useState } from 'react';
// import { Route, Routes , Link} from 'react-router-dom';
// import { ArrowRight, Camera, Globe, MessageSquare, ShieldCheck, Sprout } from 'lucide-react';

// type Language = 'en' | 'hi';

// const COPY: Record<
//   Language,
//   {
//     brand: string;
//     navOverview: string;
//     navWorkflow: string;
//     navSafety: string;
//     langToggleLabel: string;
//     heroHeadline: string;
//     heroBody: string;
//     primaryAction: string;
//     workflowHeading: string;
//     steps: { title: string; detail: string }[];
//     safetyHeading: string;
//     safetyPoints: string[];
//     footerNote: string;
//   }
// > = {
//   en: {
//     brand: 'AI Krishi Mitra',
//     navOverview: 'Overview',
//     navWorkflow: 'How It Works',
//     navSafety: 'Safety',
//     langToggleLabel: 'हिन्दी',
//     heroHeadline: 'Smart Crop Disease Detection & AI Farming Assistant',
//     heroBody:
//       'Built for Indian farmers to inspect crop leaf photos, review verified disease symptoms, and ask follow-up agricultural questions in plain English or Hindi.',
//     primaryAction: 'Explore Workflow',
//     workflowHeading: 'Three-Step Farmer Workflow',
//     steps: [
//       {
//         title: '01. Capture Crop Leaf',
//         detail:
//           'Upload or capture a clear photo of an affected leaf directly from mobile or desktop.',
//       },
//       {
//         title: '02. CNN Leaf Classification',
//         detail:
//           'A dedicated vision model evaluates visible leaf patterns and reports transparent confidence levels.',
//       },
//       {
//         title: '03. Contextual AI Guidance',
//         detail:
//           'A farming assistant opens automatically with your crop report to answer care and prevention questions.',
//       },
//     ],
//     safetyHeading: 'Grounded Agricultural Safety Standards',
//     safetyPoints: [
//       'Low-confidence predictions are flagged as uncertain instead of guessing a disease.',
//       'Management advice is grounded in verified agricultural knowledge, never unverified chemical prescriptions.',
//       'Farmers are guided to consult local Krishi Vigyan Kendra (KVK) experts whenever verification is needed.',
//     ],
//     footerNote: 'AI Krishi Mitra · Multilingual Agricultural Advisory Platform',
//   },
//   hi: {
//     brand: 'एआई कृषि मित्र',
//     navOverview: 'परिचय',
//     navWorkflow: 'कार्य प्रणाली',
//     navSafety: 'सुरक्षा नियम',
//     langToggleLabel: 'English',
//     heroHeadline: 'स्मार्ट फसल रोग पहचान और एआई कृषि सहायक',
//     heroBody:
//       'किसानों के लिए सरल मंच जहाँ फसल की पत्ती की फोटो से रोग के लक्षण समझे जा सकते हैं और हिंदी या अंग्रेजी में खेती से जुड़े सवाल पूछे जा सकते हैं।',
//     primaryAction: 'कार्य प्रणाली देखें',
//     workflowHeading: 'किसानों के लिए तीन आसान चरण',
//     steps: [
//       {
//         title: '01. पत्ती की फोटो लें',
//         detail: 'मोबाइल कैमरे या गैलरी से प्रभावित फसल की पत्ती की साफ तस्वीर अपलोड करें।',
//       },
//       {
//         title: '02. एआई द्वारा रोग जांच',
//         detail:
//           'समर्पित विज़न मॉडल पत्ती के लक्षणों की जांच करके पारदर्शी विश्वास स्तर (Confidence) दिखाता है।',
//       },
//       {
//         title: '03. संदर्भ-आधारित कृषि सलाह',
//         detail:
//           'जांच रिपोर्ट के आधार पर एआई चैट सहायक तुरंत खुलता है ताकि आप देखभाल के सवाल पूछ सकें।',
//       },
//     ],
//     safetyHeading: 'विश्वसनीय कृषि सुरक्षा मानक',
//     safetyPoints: [
//       'कम विश्वास (Low Confidence) वाले परिणामों को अनिश्चित बताया जाता है, गलत अनुमान नहीं दिखाया जाता।',
//       'उपचार सुझाव केवल प्रमाणित कृषि जानकारी पर आधारित होते हैं, बिना पुष्टि के रासायनिक दवाएं नहीं बताई जातीं।',
//       'जहाँ आवश्यक हो, स्थानीय कृषि विज्ञान केंद्र (KVK) के विशेषज्ञ से सलाह लेने की अनुशंसा की जाती है।',
//     ],
//     footerNote: 'एआई कृषि मित्र · बहुभाषी कृषि सहायता मंच',
//   },
// };

// function InitialLandingScreen() {
//   const [language, setLanguage] = useState<Language>('en');
//   const content = COPY[language];

//   const toggleLanguage = () => {
//     setLanguage((prev) => (prev === 'en' ? 'hi' : 'en'));
//   };

//   return (
//     <div className="min-h-screen bg-[#f8faf8] text-slate-900 flex flex-col">
//       <header className="bg-white border-b border-emerald-950/10">
//         <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
//           <a
//             href="#overview"
//             className="text-lg font-bold tracking-tight text-emerald-900 whitespace-nowrap shrink-0 flex items-center gap-2"
//           >
//             <Sprout className="w-5 h-5 text-emerald-700" aria-hidden="true" />
//             <span>{content.brand}</span>
//           </a>

//           <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
//             <a
//               href="#overview"
//               className="hover:text-emerald-800 transition-colors whitespace-nowrap shrink-0"
//             >
//               {content.navOverview}
//             </a>
//             <a
//               href="#workflow"
//               className="hover:text-emerald-800 transition-colors whitespace-nowrap shrink-0"
//             >
//               {content.navWorkflow}
//             </a>
//             <a
//               href="#safety"
//               className="hover:text-emerald-800 transition-colors whitespace-nowrap shrink-0"
//             >
//               {content.navSafety}
//             </a>
//           </nav>

//           <div className="shrink-0">
//             <button
//               type="button"
//               onClick={toggleLanguage}
//               className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-900 hover:bg-emerald-100 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
//             >
//               <Globe className="w-4 h-4 text-emerald-700" aria-hidden="true" />
//               <span>{content.langToggleLabel}</span>
//             </button>
//           </div>
//         </div>
//       </header>

//       <main className="flex-1">
//         <section id="overview" className="bg-white border-b border-emerald-950/10">
//           <div className="max-w-6xl mx-auto px-6 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
//             <div className="lg:col-span-7 space-y-6">
//               <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 leading-[1.15] [text-wrap:balance]">
//                 {content.heroHeadline}
//               </h1>
//               <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-2xl">
//                 {content.heroBody}
//               </p>
//               <div className="pt-2">
//                 <a
//                   href="#workflow"
//                   className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
//                 >
//                   <span>{content.primaryAction}</span>
//                   <ArrowRight className="w-4 h-4" aria-hidden="true" />
//                 </a>
//               </div>
//             </div>

//             <div className="lg:col-span-5">
//               <div className="rounded-2xl bg-emerald-90 bg-green-800 text-white p-8 space-y-6">
//                 <div className="w-12 h-12 rounded-xl bg-emerald-800 flex items-center justify-center">
//                   <Sprout className="w-6 h-6  text-emerald-200"  aria-hidden="true"/>
//                 </div>
//                 <div className="space-y-2">
//                   <h2 className="text-xl font-semibold text-white">AI Krishi Mitra</h2>
//                   <p className="text-sm text-emerald-100/90 leading-relaxed">
//                     {language === 'en'
//    ///                   ? 'English · हिन्दी · Architecture prepared for ଓଡ଼ିଆ (Odia)'
//                       : 'हिन्दी · English · ଓଡ଼ିଆ (ओड़िया) विस्तार के लिए तैयार'}
//                   </p>
//                 </div>
//                 <div className="pt-4 border-t border-emerald-800 grid grid-cols-2 gap-4 text-sm">
//                   <Link
//                      to="/detect"
//                      className="flex items-center gap-2 text-emerald-100 hover:text-white cursor-pointer"
//                   >
//                     <Camera className="w-4 h-4 text-emerald-300 shrink-0" aria-hidden="true" />
//                     <span>{language === 'en' ? 'Leaf Scan' : 'पत्ती स्कैन'}</span>
//                   </Link>
//                   <div className="flex items-center gap-2 text-emerald-100">
//                     <MessageSquare className="w-4 h-4 text-emerald-300 shrink-0" aria-hidden="true" />
//                     <span>{language === 'en' ? 'Guided Chat' : 'कृषि चैट'}</span>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>

//         <section id="workflow" className="max-w-6xl mx-auto px-6 py-16">
//           <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900 mb-8">
//             {content.workflowHeading}
//           </h2>
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//             {content.steps.map((step) => (
//               <div
//                 key={step.title}
//                 className="bg-white rounded-xl border border-slate-200 p-6 space-y-3"
//               >
//                 <h3 className="text-lg font-semibold text-emerald-900">{step.title}</h3>
//                 <p className="text-sm text-slate-600 leading-relaxed">{step.detail}</p>
//               </div>
//             ))}
//           </div>
//         </section>

//         <section id="safety" className="max-w-6xl mx-auto px-6 pb-20">
//           <div className="bg-emerald-50/70 border border-emerald-200/80 rounded-2xl p-8 md:p-10 space-y-6">
//             <div className="flex items-center gap-3">
//               <ShieldCheck className="w-6 h-6 text-emerald-700 shrink-0" aria-hidden="true" />
//               <h2 className="text-xl md:text-2xl font-bold text-slate-900">
//                 {content.safetyHeading}
//               </h2>
//             </div>
//             <ul className="space-y-3 text-sm md:text-base text-slate-700">
//               {content.safetyPoints.map((point) => (
//                 <li key={point} className="leading-relaxed">
//                   {point}
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </section>
//       </main>

//       <footer className="bg-white border-t border-slate-200 py-6">
//         <div className="max-w-6xl mx-auto px-6 text-xs text-slate-500">
//           {content.footerNote}
//         </div>
//       </footer>
//     </div>
//   );
// }



// type PredictionResult = {
//   success: boolean;
//   predicted_disease: string;
//   confidence: number;
//   status: string;
//   recommendation: string;
//   top_predictions: {
//     disease: string;
//     confidence: number;
//   }[];
// };

// function CropScanPage() {
//   const [image, setImage] = useState<File | null>(null);
//   const [preview, setPreview] = useState<string | null>(null);
//   const [result, setResult] = useState<PredictionResult | null>(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');

//   function handleImageChange(
//     event: React.ChangeEvent<HTMLInputElement>
//   ) {
//     const file = event.target.files?.[0];

//     if (file) {
//       if (!file.type.startsWith('image/')) {
//         setError('Please select a valid image.');
//         return;
//       }

//       setImage(file);
//       setPreview(URL.createObjectURL(file));
//       setResult(null);
//       setError('');
//     }
//   }

//   async function handleAnalyze() {
//     if (!image) return;

//     setLoading(true);
//     setError('');
//     setResult(null);

//     try {
//       const formData = new FormData();
//       formData.append('file', image);

//       const response = await fetch(
//         'http://localhost:8080/api/predict',
//         {
//           method: 'POST',
//           body: formData,
//         }
//       );

//       const data = await response.json();

//       if (!response.ok || !data.success) {
//         throw new Error(data.error || 'Prediction failed.');
//       }

//       setResult(data as PredictionResult);
//     } catch (err) {
//       setError(
//         err instanceof Error
// //          ? err.message
//           : 'Something went wrong. Please try again.'
//       );
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <main className="min-h-screen bg-slate-50 p-6">
//       <div className="max-w-2xl mx-auto bg-white rounded-2xl p-8 shadow">

//         <h1 className="text-3xl font-bold mb-3">
//           Crop Disease Detection
//         </h1>

//         <p className="text-slate-600 mb-6">
//           Upload a clear photo of an affected crop leaf.
//         </p>

//         <input
//           type="file"
//           accept="image/jpeg,image/png,image/webp"
//           onChange={handleImageChange}
//           className="block w-full border rounded-lg p-3"
//         />

//         {preview && (
//           <div className="mt-5">
//             <img
//               src={preview}
//               alt="Selected crop leaf"
//               className="w-full max-h-80 object-contain rounded-lg"
//             />

//             <p className="mt-2 text-sm text-slate-600">
//               Selected: {image?.name}
//             </p>
//           </div>
//         )}

//         <button
//           disabled={!image || loading}
//           onClick={handleAnalyze}
//           className="mt-6 bg-emerald-700 text-white px-6 py-3 rounded-lg disabled:opacity-50 hover:bg-emerald-800"
//         >
//           {loading ? 'Analyzing Image...' : 'Analyze Crop'}
//         </button>

//         {loading && (
//           <p className="mt-4 text-emerald-700">
//             AI model is analyzing your crop image. Please wait...
//           </p>
//         )}

//         {error && (
//           <div className="mt-5 p-4 rounded-lg bg-red-50 text-red-700">
//             {error}
//           </div>
//         )}

//         {result && (
//           <div className="mt-8 border border-emerald-200 rounded-xl p-6">

//             <h2 className="text-xl font-bold text-emerald-900 mb-4">
//               Prediction Result
//             </h2>

//             <p className="text-sm text-slate-500">
//               Predicted Disease
//             </p>

//             <h3 className="text-2xl font-bold text-slate-900 mt-1">
//               {result.predicted_disease.replaceAll('_', ' ')}
//             </h3>

//             <div className="mt-5">
//               <div className="flex justify-between mb-2">
//                 <span className="font-medium">
//                   Confidence
//                 </span>

//                 <span className="font-bold text-emerald-700">
//                   {result.confidence.toFixed(2)}%
//                 </span>
//               </div>

//               <div className="w-full bg-slate-200 rounded-full h-3">
//                 <div
//                   className="bg-emerald-600 h-3 rounded-full"
//                   style={{
//                     width: `${result.confidence}%`,
//                   }}
//                 />
//               </div>
//             </div>

//             <div className="mt-5">
//               <p className="text-sm text-slate-500">
//                 Detection Status
//               </p>

//               <p className="font-semibold mt-1">
//                 {result.status.replaceAll('_', ' ')}
//               </p>
//             </div>

//             <div className="mt-4 bg-emerald-50 rounded-lg p-4">
//               <h4 className="font-semibold text-emerald-900">
//                 Recommendation
//               </h4>

//               <p className="text-sm text-slate-700 mt-1">
//                 {result.recommendation}
//               </p>
//             </div>

//             <div className="mt-6">
//               <h4 className="font-semibold mb-3">
//                 Top 3 Predictions
//               </h4>

//               <div className="space-y-3">
//                 {result.top_predictions.map((prediction, index) => (
//                   <div
//                     key={prediction.disease}
//                     className="flex justify-between items-center border-b pb-2"
//                   >
//                     <span className="text-slate-700">
//                       {index + 1}. {prediction.disease.replaceAll('_', ' ')}
//                     </span>

//                     <span className="font-semibold">
//                       {prediction.confidence.toFixed(2)}%
//                     </span>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             <p className="mt-5 text-xs text-slate-500">
//               AI predictions are preliminary. Please verify the result
//               with a qualified agricultural expert before taking action.
//             </p>

//           </div>
//         )}

//         <div className="mt-6">
//           <Link to="/" className="text-emerald-700 underline">
//             Back to Home
//           </Link>
//         </div>

//       </div>
//     </main>
//   );
// }




// export default function App() {
//   return (
//   <Routes>
//   <Route path="/" element={<InitialLandingScreen />} />
//   <Route path="/detect" element={<CropScanPage />} />
//   <Route path="*" element={<InitialLandingScreen />} />
// </Routes>
//   );
// }




/*import { useState } from 'react';
import type { ChangeEvent } from 'react';
import { Route, Routes, Link } from 'react-router-dom';
import {
  ArrowRight,
  Camera,
  Globe,
  MessageSquare,
  ShieldCheck,
  Sprout,
} from 'lucide-react';
*/
/*import React, { useEffect, useRef, useState } from "react";
import {
  Camera,
  Upload,
  X,
  RefreshCw,
  Leaf,
  Loader2,
  AlertCircle,
} from "lucide-react";

type Language = 'en' | 'hi';

type PredictionResult = {
  success: boolean;
  predicted_disease: string;
  confidence: number;
  status: string;
  recommendation: string;
  top_predictions: {
    disease: string;
    confidence: number;
  }[];
};

const COPY: Record<
  Language,
  {
    brand: string;
    navOverview: string;
    navWorkflow: string;
    navSafety: string;
    langToggleLabel: string;
    heroHeadline: string;
    heroBody: string;
    primaryAction: string;
    workflowHeading: string;
    steps: { title: string; detail: string }[];
    safetyHeading: string;
    safetyPoints: string[];
    footerNote: string;
  }
> = {
  en: {
    brand: 'AI Krishi Mitra',
    navOverview: 'Overview',
    navWorkflow: 'How It Works',
    navSafety: 'Safety',
    langToggleLabel: 'हिन्दी',
    heroHeadline: 'Smart Crop Disease Detection & AI Farming Assistant',
    heroBody:
      'Built for Indian farmers to inspect crop leaf photos, review verified disease symptoms, and ask follow-up agricultural questions in plain English or Hindi.',
    primaryAction: 'Explore Workflow',
    workflowHeading: 'Three-Step Farmer Workflow',
    steps: [
      {
        title: '01. Capture Crop Leaf',
        detail:
          'Upload or capture a clear photo of an affected leaf directly from mobile or desktop.',
      },
      {
        title: '02. CNN Leaf Classification',
        detail:
          'A dedicated vision model evaluates visible leaf patterns and reports transparent confidence levels.',
      },
      {
        title: '03. Contextual AI Guidance',
        detail:
          'A farming assistant opens automatically with your crop report to answer care and prevention questions.',
      },
    ],
    safetyHeading: 'Grounded Agricultural Safety Standards',
    safetyPoints: [
      'Low-confidence predictions are flagged as uncertain instead of guessing a disease.',
      'Management advice is grounded in verified agricultural knowledge, never unverified chemical prescriptions.',
      'Farmers are guided to consult local Krishi Vigyan Kendra (KVK) experts whenever verification is needed.',
    ],
    footerNote: 'AI Krishi Mitra · Multilingual Agricultural Advisory Platform',
  },
  hi: {
    brand: 'एआई कृषि मित्र',
    navOverview: 'परिचय',
    navWorkflow: 'कार्य प्रणाली',
    navSafety: 'सुरक्षा नियम',
    langToggleLabel: 'English',
    heroHeadline: 'स्मार्ट फसल रोग पहचान और एआई कृषि सहायक',
    heroBody:
      'किसानों के लिए सरल मंच जहाँ फसल की पत्ती की फोटो से रोग के लक्षण समझे जा सकते हैं और हिंदी या अंग्रेजी में खेती से जुड़े सवाल पूछे जा सकते हैं।',
    primaryAction: 'कार्य प्रणाली देखें',
    workflowHeading: 'किसानों के लिए तीन आसान चरण',
    steps: [
      {
        title: '01. पत्ती की फोटो लें',
        detail: 'मोबाइल कैमरे या गैलरी से प्रभावित फसल की पत्ती की साफ तस्वीर अपलोड करें।',
      },
      {
        title: '02. एआई द्वारा रोग जांच',
        detail:
          'समर्पित विज़न मॉडल पत्ती के लक्षणों की जांच करके पारदर्शी विश्वास स्तर (Confidence) दिखाता है।',
      },
      {
        title: '03. संदर्भ-आधारित कृषि सलाह',
        detail:
          'जांच रिपोर्ट के आधार पर एआई चैट सहायक तुरंत खुलता है ताकि आप देखभाल के सवाल पूछ सकें।',
      },
    ],
    safetyHeading: 'विश्वसनीय कृषि सुरक्षा मानक',
    safetyPoints: [
      'कम विश्वास (Low Confidence) वाले परिणामों को अनिश्चित बताया जाता है, गलत अनुमान नहीं दिखाया जाता।',
      'उपचार सुझाव केवल प्रमाणित कृषि जानकारी पर आधारित होते हैं, बिना पुष्टि के रासायनिक दवाएं नहीं बताई जातीं।',
      'जहाँ आवश्यक हो, स्थानीय कृषि विज्ञान केंद्र (KVK) के विशेषज्ञ से सलाह लेने की अनुशंसा की जाती है।',
    ],
    footerNote: 'एआई कृषि मित्र · बहुभाषी कृषि सहायता मंच',
  },
};

function InitialLandingScreen() {
  const [language, setLanguage] = useState<Language>('en');
  const content = COPY[language];

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'hi' : 'en'));
  };

  return (
    <div className="min-h-screen bg-[#f8faf8] text-slate-900 flex flex-col">
      <header className="bg-white border-b border-emerald-950/10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
          <a
            href="#overview"
            className="text-lg font-bold tracking-tight text-emerald-900 whitespace-nowrap shrink-0 flex items-center gap-2"
          >
            <Sprout className="w-5 h-5 text-emerald-700" aria-hidden="true" />
            <span>{content.brand}</span>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#overview" className="hover:text-emerald-800 transition-colors whitespace-nowrap shrink-0">
              {content.navOverview}
            </a>
            <a href="#workflow" className="hover:text-emerald-800 transition-colors whitespace-nowrap shrink-0">
              {content.navWorkflow}
            </a>
            <a href="#safety" className="hover:text-emerald-800 transition-colors whitespace-nowrap shrink-0">
              {content.navSafety}
            </a>
          </nav>

          <button
            type="button"
            onClick={toggleLanguage}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-900 hover:bg-emerald-100 transition-colors whitespace-nowrap"
          >
            <Globe className="w-4 h-4 text-emerald-700" aria-hidden="true" />
            <span>{content.langToggleLabel}</span>
          </button>
        </div>
      </header>

      <main className="flex-1">
        <section id="overview" className="bg-white border-b border-emerald-950/10">
          <div className="max-w-6xl mx-auto px-6 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 leading-[1.15]">
                {content.heroHeadline}
              </h1>

              <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-2xl">
                {content.heroBody}
              </p>

              <a
                href="#workflow"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 transition-colors"
              >
                <span>{content.primaryAction}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-green-800 text-white p-8 space-y-6">
                <div className="w-12 h-12 rounded-xl bg-emerald-800 flex items-center justify-center">
                  <Sprout className="w-6 h-6 text-emerald-200" aria-hidden="true" />
                </div>

                <div className="space-y-2">
                  <h2 className="text-xl font-semibold text-white">
                    AI Krishi Mitra
                  </h2>
                  <p className="text-sm text-emerald-100/90 leading-relaxed">
                    {language === 'en'
                      ? 'English · हिन्दी · Architecture prepared for ଓଡ଼ିଆ (Odia)'
                      : 'हिन्दी · English · ଓଡ଼ିଆ (ओड़िया) विस्तार के लिए तैयार'}
                  </p>
                </div>

                <div className="pt-4 border-t border-emerald-800 grid grid-cols-2 gap-4 text-sm">
                  <Link to="/detect" className="flex items-center gap-2 text-emerald-100 hover:text-white">
                    <Camera className="w-4 h-4 text-emerald-300" aria-hidden="true" />
                    <span>{language === 'en' ? 'Leaf Scan' : 'पत्ती स्कैन'}</span>
                  </Link>

                  <div className="flex items-center gap-2 text-emerald-100">
                    <MessageSquare className="w-4 h-4 text-emerald-300" aria-hidden="true" />
                    <span>{language === 'en' ? 'Guided Chat' : 'कृषि चैट'}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="workflow" className="max-w-6xl mx-auto px-6 py-16">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900 mb-8">
            {content.workflowHeading}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.steps.map((step) => (
              <div key={step.title} className="bg-white rounded-xl border border-slate-200 p-6 space-y-3">
                <h3 className="text-lg font-semibold text-emerald-900">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="safety" className="max-w-6xl mx-auto px-6 pb-20">
          <div className="bg-emerald-50/70 border border-emerald-200/80 rounded-2xl p-8 md:p-10 space-y-6">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-emerald-700" aria-hidden="true" />
              <h2 className="text-xl md:text-2xl font-bold text-slate-900">
                {content.safetyHeading}
              </h2>
            </div>

            <ul className="space-y-3 text-sm md:text-base text-slate-700 list-disc pl-5">
              {content.safetyPoints.map((point) => (
                <li key={point} className="leading-relaxed">
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-slate-200 py-6">
        <div className="max-w-6xl mx-auto px-6 text-xs text-slate-500">
          {content.footerNote}
        </div>
      </footer>
    </div>
  );
}
*/
/*function CropScanPage() {
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  function handleImageChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image.');
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError('Image size must be less than 10 MB.');
      return;
    }

    if (preview) {
      URL.revokeObjectURL(preview);
    }

    setImage(file);
    setPreview(URL.createObjectURL(file));
    setResult(null);
    setError('');
  }

  async function handleAnalyze() {
    if (!image) return;

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const formData = new FormData();
      formData.append('file', image);

      const response = await fetch('http://localhost:8080/api/predict', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Prediction failed. Please try again.');
      }

      setResult(data as PredictionResult);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to connect to the prediction server.'
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 p-4 md:p-6">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl p-6 md:p-8 shadow">
        <div className="flex items-center gap-3 mb-5">
          <div className="bg-emerald-100 p-3 rounded-xl">
            <Sprout className="w-7 h-7 text-emerald-700" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">
              Crop Disease Detection
            </h1>
            <p className="text-sm text-slate-500">
              AI Krishi Mitra
            </p>
          </div>
        </div>

        <p className="text-slate-600 mb-6">
          Upload a clear photo of an affected crop leaf.
        </p>

        <label className="block font-medium text-sm mb-2">
          Select Crop Image
        </label>

        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleImageChange}
          className="block w-full border border-slate-300 rounded-lg p-3"
        />

        {preview && (
          <div className="mt-5">
            <img
              src={preview}
              alt="Selected crop leaf"
              className="w-full max-h-80 object-contain rounded-lg bg-slate-50"
            />
            <p className="mt-2 text-sm text-slate-600">
              Selected: {image?.name}
            </p>
          </div>
        )}

        <button
          disabled={!image || loading}
          onClick={handleAnalyze}
          className="mt-6 w-full bg-emerald-700 text-white px-6 py-3 rounded-lg font-semibold disabled:opacity-50 hover:bg-emerald-800 transition-colors"
        >
          {loading ? 'Analyzing Image...' : 'Analyze Crop'}
        </button>

        {loading && (
          <div className="mt-5 p-4 rounded-lg bg-emerald-50 text-emerald-800 text-center">
            <p className="font-medium">
              AI model is analyzing your crop image...
            </p>
            <p className="text-sm mt-1">
              Please wait.
            </p>
          </div>
        )}

        {error && (
          <div className="mt-5 p-4 rounded-lg bg-red-50 border border-red-200 text-red-700">
            <p className="font-semibold">Something went wrong</p>
            <p className="text-sm mt-1">{error}</p>
          </div>
        )}

        {result && (
          <div className="mt-8 border border-emerald-200 rounded-xl p-5 md:p-6">
            <div className="flex items-center gap-2 mb-5">
              <ShieldCheck className="w-6 h-6 text-emerald-700" />
              <h2 className="text-xl font-bold text-emerald-900">
                Prediction Result
              </h2>
            </div>

            <p className="text-sm text-slate-500">
              Predicted Disease
            </p>

            <h3 className="text-2xl font-bold text-slate-900 mt-1">
              {result.predicted_disease.replace(/_/g, ' ')}
            </h3>

            <div className="mt-5">
              <div className="flex justify-between mb-2">
                <span className="font-medium text-slate-700">
                  Confidence
                </span>
                <span className="font-bold text-emerald-700">
                  {result.confidence.toFixed(2)}%
                </span>
              </div>

              <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-emerald-600 h-3 rounded-full transition-all"
                  style={{
                    width: `${Math.min(100, Math.max(0, result.confidence))}%`,
                  }}
                />
              </div>
            </div>

            <div className="mt-5">
              <p className="text-sm text-slate-500">
                Detection Status
              </p>
              <p className="font-semibold mt-1 text-slate-800">
                {result.status.replace(/_/g, ' ')}
              </p>
            </div>

            <div className="mt-4 bg-emerald-50 rounded-lg p-4">
              <h4 className="font-semibold text-emerald-900">
                Recommendation
              </h4>
              <p className="text-sm text-slate-700 mt-1">
                {result.recommendation}
              </p>
            </div>

            <div className="mt-6">
              <h4 className="font-semibold mb-3">
                Top 3 Predictions
              </h4>

              <div className="space-y-3">
                {result.top_predictions?.map((prediction, index) => (
                  <div
                    key={prediction.disease}
                    className="flex justify-between items-center border-b border-slate-100 pb-2 gap-3"
                  >
                    <span className="text-sm text-slate-700">
                      {index + 1}. {prediction.disease.replace(/_/g, ' ')}
                    </span>
                    <span className="font-semibold text-sm whitespace-nowrap">
                      {prediction.confidence.toFixed(2)}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-5 text-xs text-slate-500 leading-relaxed">
              AI predictions are preliminary. Please verify the result
              with a qualified agricultural expert before taking action.
            </p>
          </div>
        )}

        <div className="mt-6">
          <Link to="/" className="text-emerald-700 underline">
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}*/

/*function CropScanPage() {

  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [cameraOn, setCameraOn] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<any>(null);

  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    setCameraOn(false);
  };

  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  const startCamera = async () => {
    setError("");

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: "environment" } },
        audio: false,
      });

      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }

      setCameraOn(true);
    } catch (err) {
      setError("Camera access nahi mila. Browser permission allow karke dobara try karein.");
    }
  };

  const capturePhoto = () => {
    const video = videoRef.current;
    if (!video || !video.videoWidth) {
      setError("Camera abhi ready nahi hai. Thoda wait karein.");
      return;
    }

    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const context = canvas.getContext("2d");
    if (!context) return;

    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob((blob) => {
      if (!blob) {
        setError("Photo capture nahi ho payi.");
        return;
      }

      const photo = new File([blob], "crop-leaf.jpg", {
        type: "image/jpeg",
      });

      setFile(photo);
      setPreview(URL.createObjectURL(photo));
      setResult(null);
      setError("");
      stopCamera();
    }, "image/jpeg", 0.92);
  };

  const handleFile = (selectedFile?: File) => {
    if (!selectedFile) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(selectedFile.type)) {
      setError("Only JPG, PNG aur WEBP images allowed hain.");
      return;
    }

    if (selectedFile.size > 10 * 1024 * 1024) {
      setError("Image size 10 MB se kam honi chahiye.");
      return;
    }

    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
    setResult(null);
    setError("");
    stopCamera();
  };

  const resetPhoto = () => {
    if (preview) URL.revokeObjectURL(preview);
    setFile(null);
    setPreview(null);
    setResult(null);
    setError("");
  };

  const analyzeImage = async () => {
    if (!file) {
      setError("Pehle crop ki image select ya capture karein.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("http://localhost:8080/api/predict", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || data.detail || "Prediction failed.");
      }

      setResult(data);
    } catch (err: any) {
      setError(err.message || "Server se connection nahi ho paya.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-12">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100 text-green-700">
            <Leaf size={32} />
          </div>
          <h1 className="text-3xl font-bold text-slate-900">
            Crop Disease Detection
          </h1>
          <p className="mt-2 text-slate-600">
            Capture or upload a crop leaf image for AI analysis.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          {!preview && !cameraOn && (
            <div className="grid gap-4 sm:grid-cols-2">
              <button
                onClick={startCamera}
                className="flex flex-col items-center rounded-xl border-2 border-green-600 p-8 text-green-700 transition hover:bg-green-50"
              >
                <Camera size={36} />
                <span className="mt-3 font-semibold">Open Camera</span>
                <span className="mt-1 text-sm">Take a live photo</span>
              </button>

              <button
                onClick={() => inputRef.current?.click()}
                className="flex flex-col items-center rounded-xl border-2 border-dashed border-slate-300 p-8 text-slate-700 transition hover:bg-slate-50"
              >
                <Upload size={36} />
                <span className="mt-3 font-semibold">Upload Image</span>
                <span className="mt-1 text-sm">Choose from device</span>
              </button>
            </div>
          )}

          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={(e) => handleFile(e.target.files?.[0])}
          />

          {cameraOn && (
            <div>
              <video
                ref={videoRef}
                autoPlay
                playsInline
                className="w-full rounded-xl bg-black"
              />

              <div className="mt-4 flex flex-wrap justify-center gap-3">
                <button
                  onClick={capturePhoto}
                  className="flex items-center gap-2 rounded-lg bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700"
                >
                  <Camera size={20} /> Capture Photo
                </button>

                <button
                  onClick={stopCamera}
                  className="flex items-center gap-2 rounded-lg border px-6 py-3"
                >
                  <X size={20} /> Close Camera
                </button>
              </div>
            </div>
          )}

          {preview && (
            <div>
              <img
                src={preview}
                alt="Selected crop leaf"
                className="mx-auto max-h-96 w-full rounded-xl object-contain"
              />

              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <button
                  onClick={resetPhoto}
                  disabled={loading}
                  className="flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-3 font-medium hover:bg-slate-50 disabled:opacity-50"
                >
                  <RefreshCw size={18} /> Retake / Change
                </button>

                <button
                  onClick={analyzeImage}
                  disabled={loading}
                  className="flex items-center gap-2 rounded-lg bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700 disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <Loader2 className="animate-spin" size={20} />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Leaf size={20} /> Analyze Crop
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {error && (
            <div className="mt-5 flex items-start gap-2 rounded-lg bg-red-50 p-4 text-sm text-red-700">
              <AlertCircle size={20} className="shrink-0" />
              {error}
            </div>
          )}
        </div>

        {result && (
          <div className="mt-6 rounded-2xl border border-green-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900">
              Analysis Result
            </h2>

            <p className="mt-4 text-lg font-semibold text-green-700">
              {result.predicted_class || result.prediction || result.disease || "Prediction received"}
            </p>

            {result.confidence !== undefined && (
              <div className="mt-3">
                <div className="mb-2 flex justify-between text-sm">
                  <span>Confidence</span>
                  <span className="font-semibold">
                    {Number(result.confidence).toFixed(2)}%
                  </span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-green-600"
                    style={{
                      width: `${Math.min(100, Math.max(0, Number(result.confidence)))}%`,
                    }}
                  />
                </div>
              </div>
            )}

            {result.status && (
              <p className="mt-3 text-sm text-slate-600">
                Status: {result.status}
              </p>
            )}

            {(result.recommendation || result.message) && (
              <div className="mt-4 rounded-lg bg-green-50 p-4 text-slate-700">
                <strong>Recommendation:</strong>
                <p className="mt-1">
                  {result.recommendation || result.message}
                </p>
              </div>
            )}

            {result.top_predictions && (
              <div className="mt-4">
                <h3 className="font-semibold">Other possible predictions</h3>
                <ul className="mt-2 space-y-2">
                  {result.top_predictions.map((item: any, index: number) => (
                    <li key={index} className="text-sm text-slate-600">
                      {item.class_name || item.label || item.class || "Prediction"}:
                      {" "}
                      {item.confidence !== undefined
                        ? `${Number(item.confidence).toFixed(2)}%`
                        : ""}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <p className="mt-5 text-xs text-slate-500">
              AI results are advisory. Confirm uncertain diagnoses with an agricultural expert.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}


export default function App() {
  return (
    <Routes>
      <Route path="/" element={<InitialLandingScreen />} />
      <Route path="/detect" element={<CropScanPage />} />
      <Route path="*" element={<InitialLandingScreen />} />
    </Routes>
  );
}
*/



/*import React, { useEffect, useRef, useState } from "react";
import {
  Camera,
  Upload,
  X,
  RefreshCw,
  Leaf,
  Loader2,
  AlertCircle,
  Sprout,
  Globe,
  ArrowRight,
  MessageSquare,
  ShieldCheck,
} from "lucide-react";
import { Link, Routes, Route } from "react-router-dom";

type Language = "en" | "hi";

type PredictionResult = {
  success: boolean;
  predicted_disease: string;
  confidence: number;
  status: string;
  recommendation: string;
  top_predictions: {
    disease: string;
    confidence: number;
  }[];
};

const COPY: Record<
  Language,
  {
    brand: string;
    navOverview: string;
    navWorkflow: string;
    navSafety: string;
    langToggleLabel: string;
    heroHeadline: string;
    heroBody: string;
    primaryAction: string;
    workflowHeading: string;
    steps: { title: string; detail: string }[];
    safetyHeading: string;
    safetyPoints: string[];
    footerNote: string;
  }
> = {
  en: {
    brand: "AI Krishi Mitra",
    navOverview: "Overview",
    navWorkflow: "How It Works",
    navSafety: "Safety",
    langToggleLabel: "हिन्दी",
    heroHeadline: "Smart Crop Disease Detection & AI Farming Assistant",
    heroBody:
      "Built for Indian farmers to inspect crop leaf photos, review verified disease symptoms, and ask follow-up agricultural questions in plain English or Hindi.",
    primaryAction: "Explore Workflow",
    workflowHeading: "Three-Step Farmer Workflow",
    steps: [
      {
        title: "01. Capture Crop Leaf",
        detail:
          "Upload or capture a clear photo of an affected leaf directly from mobile or desktop.",
      },
      {
        title: "02. CNN Leaf Classification",
        detail:
          "A dedicated vision model evaluates visible leaf patterns and reports transparent confidence levels.",
      },
      {
        title: "03. Contextual AI Guidance",
        detail:
          "A farming assistant opens with your crop report to answer care and prevention questions.",
      },
    ],
    safetyHeading: "Grounded Agricultural Safety Standards",
    safetyPoints: [
      "Low-confidence predictions are flagged as uncertain instead of guessing a disease.",
      "Management advice is grounded in verified agricultural knowledge, never unverified chemical prescriptions.",
      "Farmers are guided to consult local Krishi Vigyan Kendra (KVK) experts whenever verification is needed.",
    ],
    footerNote:
      "AI Krishi Mitra · Multilingual Agricultural Advisory Platform",
  },
  hi: {
    brand: "एआई कृषि मित्र",
    navOverview: "परिचय",
    navWorkflow: "कार्य प्रणाली",
    navSafety: "सुरक्षा नियम",
    langToggleLabel: "English",
    heroHeadline: "स्मार्ट फसल रोग पहचान और एआई कृषि सहायक",
    heroBody:
      "किसानों के लिए सरल मंच जहाँ फसल की पत्ती की फोटो से रोग के लक्षण समझे जा सकते हैं और हिंदी या अंग्रेजी में खेती से जुड़े सवाल पूछे जा सकते हैं।",
    primaryAction: "कार्य प्रणाली देखें",
    workflowHeading: "किसानों के लिए तीन आसान चरण",
    steps: [
      {
        title: "01. पत्ती की फोटो लें",
        detail:
          "मोबाइल कैमरे या गैलरी से प्रभावित फसल की पत्ती की साफ तस्वीर अपलोड करें।",
      },
      {
        title: "02. एआई द्वारा रोग जांच",
        detail:
          "समर्पित विज़न मॉडल पत्ती के लक्षणों की जांच करके विश्वास स्तर (Confidence) दिखाता है।",
      },
      {
        title: "03. संदर्भ-आधारित कृषि सलाह",
        detail:
          "जांच रिपोर्ट के आधार पर कृषि सहायक आपके सवालों का जवाब देने में मदद करेगा।",
      },
    ],
    safetyHeading: "विश्वसनीय कृषि सुरक्षा मानक",
    safetyPoints: [
      "कम विश्वास (Low Confidence) वाले परिणामों को अनिश्चित बताया जाता है, गलत अनुमान नहीं दिखाया जाता।",
      "उपचार सुझाव प्रमाणित कृषि जानकारी पर आधारित होने चाहिए। बिना पुष्टि के रासायनिक दवाएं नहीं बताई जातीं।",
      "जहाँ आवश्यक हो, स्थानीय कृषि विज्ञान केंद्र (KVK) के विशेषज्ञ से सलाह लेने की अनुशंसा की जाती है।",
    ],
    footerNote: "एआई कृषि मित्र · बहुभाषी कृषि सहायता मंच",
  },
};

function InitialLandingScreen() {
  const [language, setLanguage] = useState<Language>("en");
  const content = COPY[language];

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "en" ? "hi" : "en"));
  };

  return (
    <div className="min-h-screen bg-[#f8faf8] text-slate-900 flex flex-col">
      <header className="bg-white border-b border-emerald-950/10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
          <a
            href="#overview"
            className="text-lg font-bold tracking-tight text-emerald-900 whitespace-nowrap shrink-0 flex items-center gap-2"
          >
            <Sprout className="w-5 h-5 text-emerald-700" />
            <span>{content.brand}</span>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#overview" className="hover:text-emerald-800">
              {content.navOverview}
            </a>
            <a href="#workflow" className="hover:text-emerald-800">
              {content.navWorkflow}
            </a>
            <a href="#safety" className="hover:text-emerald-800">
              {content.navSafety}
            </a>
          </nav>

          <button
            type="button"
            onClick={toggleLanguage}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-900 hover:bg-emerald-100"
          >
            <Globe className="w-4 h-4" />
            <span>{content.langToggleLabel}</span>
          </button>
        </div>
      </header>

      <main className="flex-1">
        <section id="overview" className="bg-white border-b border-emerald-950/10">
          <div className="max-w-6xl mx-auto px-6 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 leading-[1.15]">
                {content.heroHeadline}
              </h1>

              <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-2xl">
                {content.heroBody}
              </p>

              <a
                href="#workflow"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800"
              >
                <span>{content.primaryAction}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-green-800 text-white p-8 space-y-6">
                <div className="w-12 h-12 rounded-xl bg-emerald-800 flex items-center justify-center">
                  <Sprout className="w-6 h-6 text-emerald-200" />
                </div>

                <div className="space-y-2">
                  <h2 className="text-xl font-semibold">AI Krishi Mitra</h2>
                  <p className="text-sm text-emerald-100/90">
                    {language === "en"
                      ? "English · हिन्दी · Architecture prepared for ଓଡ଼ିଆ (Odia)"
                      : "हिन्दी · English · ଓଡ଼ିଆ (ओड़िया) विस्तार के लिए तैयार"}
                  </p>
                </div>

                <div className="pt-4 border-t border-emerald-700 grid grid-cols-2 gap-4 text-sm">
                  <Link
                    to="/detect"
                    className="flex items-center gap-2 text-emerald-100 hover:text-white"
                  >
                    <Camera className="w-4 h-4 text-emerald-300" />
                    <span>{language === "en" ? "Leaf Scan" : "पत्ती स्कैन"}</span>
                  </Link>

                  <div className="flex items-center gap-2 text-emerald-100">
                    <MessageSquare className="w-4 h-4 text-emerald-300" />
                    <span>{language === "en" ? "Guided Chat" : "कृषि चैट"}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="workflow" className="max-w-6xl mx-auto px-6 py-16">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-8">
            {content.workflowHeading}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.steps.map((step) => (
              <div
                key={step.title}
                className="bg-white rounded-xl border border-slate-200 p-6 space-y-3"
              >
                <h3 className="text-lg font-semibold text-emerald-900">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="safety" className="max-w-6xl mx-auto px-6 pb-20">
          <div className="bg-emerald-50/70 border border-emerald-200/80 rounded-2xl p-8 md:p-10 space-y-6">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-emerald-700" />
              <h2 className="text-xl md:text-2xl font-bold text-slate-900">
                {content.safetyHeading}
              </h2>
            </div>

            <ul className="space-y-3 text-sm md:text-base text-slate-700 list-disc pl-5">
              {content.safetyPoints.map((point) => (
                <li key={point} className="leading-relaxed">
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-slate-200 py-6">
        <div className="max-w-6xl mx-auto px-6 text-xs text-slate-500">
          {content.footerNote}
        </div>
      </footer>
    </div>
  );
}

function CropScanPage() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [cameraOn, setCameraOn] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<PredictionResult | null>(null);

  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Attach the camera stream after the video element is rendered.
  useEffect(() => {
    if (cameraOn && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
      videoRef.current.play().catch(() => {
        setError("Camera preview start nahi ho paya.");
      });
    }
  }, [cameraOn]);

  // Stop the camera when this page is closed.
  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((track) => track.stop());
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    setCameraOn(false);
  };

  const startCamera = async () => {
    setError("");

    if (!navigator.mediaDevices?.getUserMedia) {
      setError("Camera is not supported. Please use HTTPS or localhost.");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: "environment" } },
        audio: false,
      });

      streamRef.current = stream;
      setCameraOn(true);
    } catch {
      setError(
        "Camera access nahi mila. Browser settings mein camera permission allow karein."
      );
    }
  };

  const capturePhoto = () => {
    const video = videoRef.current;

    if (!video || video.videoWidth === 0) {
      setError("Camera abhi ready nahi hai. Thoda wait karein.");
      return;
    }

    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const context = canvas.getContext("2d");

    if (!context) {
      setError("Photo capture nahi ho payi.");
      return;
    }

    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob(
      (blob) => {
        if (!blob) {
          setError("Photo capture nahi ho payi.");
          return;
        }

        const photo = new File([blob], "crop-leaf.jpg", {
          type: "image/jpeg",
        });

        if (preview) URL.revokeObjectURL(preview);

        setFile(photo);
        setPreview(URL.createObjectURL(photo));
        setResult(null);
        setError("");
        stopCamera();
      },
      "image/jpeg",
      0.92
    );
  };

  const handleFile = (selectedFile?: File) => {
    if (!selectedFile) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(selectedFile.type)) {
      setError("Only JPG, PNG aur WEBP images allowed hain.");
      return;
    }

    if (selectedFile.size > 10 * 1024 * 1024) {
      setError("Image size 10 MB se kam honi chahiye.");
      return;
    }

    if (preview) URL.revokeObjectURL(preview);

    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
    setResult(null);
    setError("");
    stopCamera();
  };

  const resetPhoto = () => {
    if (preview) URL.revokeObjectURL(preview);

    setFile(null);
    setPreview(null);
    setResult(null);
    setError("");

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const analyzeImage = async () => {
    if (!file) {
      setError("Pehle crop ki image select ya capture karein.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      //const response = await fetch("http://localhost:8080/api/predict", {
      const response = await fetch("https://console-thunder-drill-surrounding.trycloudflare.com/predict", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || data.detail || data.error || "Prediction failed."
        );
      }

      if (!data.predicted_disease) {
        throw new Error("Server response mein disease prediction nahi mila.");
      }

      setResult(data as PredictionResult);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Server se connection nahi ho paya."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100 text-green-700">
            <Leaf size={32} />
          </div>

          <h1 className="text-3xl font-bold text-slate-900">
            Crop Disease Detection
          </h1>

          <p className="mt-2 text-slate-600">
            Capture or upload a crop leaf image for AI analysis.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          {!preview && !cameraOn && (
            <div className="grid gap-4 sm:grid-cols-2">
              <button
                type="button"
                onClick={startCamera}
                className="flex flex-col items-center rounded-xl border-2 border-green-600 p-8 text-green-700 transition hover:bg-green-50"
              >
                <Camera size={36} />
                <span className="mt-3 font-semibold">Open Camera</span>
                <span className="mt-1 text-sm">Take a live photo</span>
              </button>

              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="flex flex-col items-center rounded-xl border-2 border-dashed border-slate-300 p-8 text-slate-700 transition hover:bg-slate-50"
              >
                <Upload size={36} />
                <span className="mt-3 font-semibold">Upload Image</span>
                <span className="mt-1 text-sm">Choose from device</span>
              </button>
            </div>
          )}

          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={(e) => handleFile(e.target.files?.[0])}
          />

          {cameraOn && (
            <div>
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                //className="w-full rounded-xl bg-black"
                className="w-full max-h-[60vh] rounded-xl bg-black object-contain"
              />

              <div className="mt-4 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={capturePhoto}
                  className="flex items-center gap-2 rounded-lg bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700"
                >
                  <Camera size={20} />
                  Capture Photo
                </button>

                <button
                  type="button"
                  onClick={stopCamera}
                  className="flex items-center gap-2 rounded-lg border px-6 py-3"
                >
                  <X size={20} />
                  Close Camera
                </button>
              </div>
            </div>
          )}

          {preview && (
            <div>
              <img
                src={preview}
                alt="Selected crop leaf"
                className="mx-auto max-h-96 w-full rounded-xl object-contain bg-slate-50"
              />

              <p className="mt-2 text-center text-sm text-slate-500">
                Selected: {file?.name}
              </p>

              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={resetPhoto}
                  disabled={loading}
                  className="flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-3 font-medium hover:bg-slate-50 disabled:opacity-50"
                >
                  <RefreshCw size={18} />
                  Retake / Change
                </button>

                <button
                  type="button"
                  onClick={analyzeImage}
                  disabled={loading}
                  className="flex items-center gap-2 rounded-lg bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700 disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <Loader2 className="animate-spin" size={20} />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Leaf size={20} />
                      Analyze Crop
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {error && (
            <div className="mt-5 flex items-start gap-2 rounded-lg bg-red-50 p-4 text-sm text-red-700">
              <AlertCircle size={20} className="shrink-0" />
              <span>{error}</span>
            </div>
          )}
        </div>

        {result && (
          <div className="mt-6 rounded-2xl border border-green-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-2">
              <ShieldCheck className="text-green-700" size={24} />
              <h2 className="text-xl font-bold text-slate-900">
                Analysis Result
              </h2>
            </div>

            <p className="mt-4 text-sm text-slate-500">
              Predicted Disease
            </p>

            <p className="mt-1 text-2xl font-bold text-green-700">
              {result.predicted_disease.replace(/_/g, " ")}
            </p>

            <div className="mt-4">
              <div className="mb-2 flex justify-between text-sm">
                <span>Confidence</span>
                <span className="font-semibold">
                  {Number(result.confidence).toFixed(2)}%
                </span>
              </div>

              <div className="h-3 overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-green-600 transition-all"
                  style={{
                    width: `${Math.min(100, Math.max(0, Number(result.confidence)))}%`,
                  }}
                />
              </div>
            </div>

            <div className="mt-5">
              <p className="text-sm text-slate-500">Detection Status</p>
              <p className="mt-1 font-semibold text-slate-800">
                {result.status?.replace(/_/g, " ")}
              </p>
            </div>

            <div className="mt-4 rounded-lg bg-green-50 p-4">
              <h3 className="font-semibold text-green-900">
                Recommendation
              </h3>
              <p className="mt-1 text-sm text-slate-700">
                {result.recommendation}
              </p>
            </div>

            {result.top_predictions?.length > 0 && (
              <div className="mt-6">
                <h3 className="mb-3 font-semibold">Top 3 Predictions</h3>

                <div className="space-y-3">
                  {result.top_predictions.map((prediction, index) => (
                    <div
                      key={`${prediction.disease}-${index}`}
                      className="flex items-center justify-between gap-3 border-b border-slate-100 pb-2"
                    >
                      <span className="text-sm text-slate-700">
                        {index + 1}. {prediction.disease.replace(/_/g, " ")}
                      </span>

                      <span className="whitespace-nowrap text-sm font-semibold">
                        {Number(prediction.confidence).toFixed(2)}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <p className="mt-5 text-xs leading-relaxed text-slate-500">
              AI predictions are preliminary. Verify uncertain results with a
              qualified agricultural expert before taking action.
            </p>
          </div>
        )}

        <div className="mt-6">
          <Link to="/" className="text-emerald-700 underline">
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<InitialLandingScreen />} />
      <Route path="/detect" element={<CropScanPage />} />
      <Route path="*" element={<InitialLandingScreen />} />
    </Routes>
  );
}*/



/*import React, { useEffect, useRef, useState } from "react";
import {
  Camera,
  Upload,
  X,
  RefreshCw,
  Leaf,
  Loader2,
  AlertCircle,
  Sprout,
  Globe,
  ArrowRight,
  MessageSquare,
  ShieldCheck,
  Bug,
  Droplets,
  ShieldAlert,
} from "lucide-react";
import { Link, Routes, Route } from "react-router-dom";

type Language = "en" | "hi";

type PredictionResult = {
  success: boolean;
  predicted_disease: string;
  confidence: number;
  status: string;
  recommendation: string;
  top_predictions: {
    disease: string;
    confidence: number;
  }[];
};

type DiseaseGuide = {
  name: string;
  scientificName: string;
  cause: string;
  symptoms: string[];
  spread: string[];
  prevention: string[];
  hindiName: string;
  hindiCause: string;
  hindiSymptoms: string[];
  hindiSpread: string[];
  hindiPrevention: string[];
};

const DISEASE_GUIDES: Record<string, DiseaseGuide> = {
  "late blight": {
    name: "Late Blight",
    scientificName: "Phytophthora infestans",
    cause:
      "Late blight is a serious disease caused by Phytophthora infestans. It commonly affects tomato and potato plants.",
    symptoms: [
      "Dark brown or black patches on leaves.",
      "Water-soaked lesions, especially during humid weather.",
      "White growth may appear around infected leaf areas under humid conditions.",
      "Brown, firm lesions can develop on tomato fruits.",
    ],
    spread: [
      "High humidity and prolonged leaf wetness.",
      "Rain splash and irrigation water.",
      "Infected plants and plant debris.",
      "Favourable cool to moderate weather conditions.",
    ],
    prevention: [
      "Remove and safely dispose of infected plant parts.",
      "Avoid overhead watering; water near the soil.",
      "Maintain proper spacing and airflow between plants.",
      "Avoid working among wet plants.",
      "Consult a local agricultural expert about approved disease-control products and follow their label instructions.",
    ],
    hindiName: "पछेती झुलसा रोग (Late Blight)",
    hindiCause:
      "यह रोग Phytophthora infestans नामक रोगजनक के कारण होता है। यह मुख्य रूप से टमाटर और आलू की फसल को प्रभावित करता है।",
    hindiSymptoms: [
      "पत्तियों पर गहरे भूरे या काले धब्बे दिखाई देना।",
      "नमी वाले मौसम में पानी जैसे गीले धब्बे बनना।",
      "अधिक नमी में संक्रमित पत्तियों के आसपास सफेद वृद्धि दिखाई देना।",
      "टमाटर के फलों पर भूरे और कठोर धब्बे बनना।",
    ],
    hindiSpread: [
      "अधिक नमी और लंबे समय तक पत्तियों का गीला रहना।",
      "बारिश की बूंदों और सिंचाई के पानी से फैलना।",
      "संक्रमित पौधों और फसल अवशेषों से फैलना।",
      "अनुकूल ठंडे से मध्यम तापमान में तेजी से फैलना।",
    ],
    hindiPrevention: [
      "संक्रमित पौधों के हिस्सों को हटाकर सुरक्षित तरीके से नष्ट करें।",
      "पत्तियों के ऊपर से पानी डालने से बचें।",
      "पौधों के बीच उचित दूरी रखें ताकि हवा का आवागमन बना रहे।",
      "गीले पौधों के बीच काम करने से बचें।",
      "किसी भी रोग नियंत्रण उत्पाद का उपयोग करने से पहले स्थानीय कृषि विशेषज्ञ से सलाह लें और उत्पाद के लेबल का पालन करें।",
    ],
  },
};

const COPY: Record<
  Language,
  {
    brand: string;
    navOverview: string;
    navWorkflow: string;
    navSafety: string;
    langToggleLabel: string;
    heroHeadline: string;
    heroBody: string;
    primaryAction: string;
    workflowHeading: string;
    steps: { title: string; detail: string }[];
    safetyHeading: string;
    safetyPoints: string[];
    footerNote: string;
  }
> = {
  en: {
    brand: "AI Krishi Mitra",
    navOverview: "Overview",
    navWorkflow: "How It Works",
    navSafety: "Safety",
    langToggleLabel: "हिन्दी",
    heroHeadline: "Smart Crop Disease Detection & AI Farming Assistant",
    heroBody:
      "Built for Indian farmers to inspect crop leaf photos, review verified disease symptoms, and ask follow-up agricultural questions in plain English or Hindi.",
    primaryAction: "Explore Workflow",
    workflowHeading: "Three-Step Farmer Workflow",
    steps: [
      {
        title: "01. Capture Crop Leaf",
        detail:
          "Upload or capture a clear photo of an affected leaf directly from mobile or desktop.",
      },
      {
        title: "02. CNN Leaf Classification",
        detail:
          "A dedicated vision model evaluates visible leaf patterns and reports transparent confidence levels.",
      },
      {
        title: "03. Contextual AI Guidance",
        detail:
          "A farming assistant opens with your crop report to answer care and prevention questions.",
      },
    ],
    safetyHeading: "Grounded Agricultural Safety Standards",
    safetyPoints: [
      "Low-confidence predictions are flagged as uncertain instead of guessing a disease.",
      "Management advice is grounded in verified agricultural knowledge, never unverified chemical prescriptions.",
      "Farmers are guided to consult local Krishi Vigyan Kendra (KVK) experts whenever verification is needed.",
    ],
    footerNote:
      "AI Krishi Mitra · Multilingual Agricultural Advisory Platform",
  },
  hi: {
    brand: "एआई कृषि मित्र",
    navOverview: "परिचय",
    navWorkflow: "कार्य प्रणाली",
    navSafety: "सुरक्षा नियम",
    langToggleLabel: "English",
    heroHeadline: "स्मार्ट फसल रोग पहचान और एआई कृषि सहायक",
    heroBody:
      "किसानों के लिए सरल मंच जहाँ फसल की पत्ती की फोटो से रोग के लक्षण समझे जा सकते हैं और हिंदी या अंग्रेजी में खेती से जुड़े सवाल पूछे जा सकते हैं।",
    primaryAction: "कार्य प्रणाली देखें",
    workflowHeading: "किसानों के लिए तीन आसान चरण",
    steps: [
      {
        title: "01. पत्ती की फोटो लें",
        detail:
          "मोबाइल कैमरे या गैलरी से प्रभावित फसल की पत्ती की साफ तस्वीर अपलोड करें।",
      },
      {
        title: "02. एआई द्वारा रोग जांच",
        detail:
          "समर्पित विज़न मॉडल पत्ती के लक्षणों की जांच करके विश्वास स्तर (Confidence) दिखाता है।",
      },
      {
        title: "03. संदर्भ-आधारित कृषि सलाह",
        detail:
          "जांच रिपोर्ट के आधार पर कृषि सहायक आपके सवालों का जवाब देने में मदद करेगा।",
      },
    ],
    safetyHeading: "विश्वसनीय कृषि सुरक्षा मानक",
    safetyPoints: [
      "कम विश्वास (Low Confidence) वाले परिणामों को अनिश्चित बताया जाता है, गलत अनुमान नहीं दिखाया जाता।",
      "उपचार सुझाव प्रमाणित कृषि जानकारी पर आधारित होने चाहिए। बिना पुष्टि के रासायनिक दवाएं नहीं बताई जातीं।",
      "जहाँ आवश्यक हो, स्थानीय कृषि विज्ञान केंद्र (KVK) के विशेषज्ञ से सलाह लेने की अनुशंसा की जाती है।",
    ],
    footerNote: "एआई कृषि मित्र · बहुभाषी कृषि सहायता मंच",
  },
};

function InitialLandingScreen() {
  const [language, setLanguage] = useState<Language>("en");
  const content = COPY[language];

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "en" ? "hi" : "en"));
  };

  return (
    <div className="min-h-screen bg-[#f8faf8] text-slate-900 flex flex-col">
      <header className="bg-white border-b border-emerald-950/10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
          <a
            href="#overview"
            className="text-lg font-bold tracking-tight text-emerald-900 whitespace-nowrap shrink-0 flex items-center gap-2"
          >
            <Sprout className="w-5 h-5 text-emerald-700" />
            <span>{content.brand}</span>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#overview" className="hover:text-emerald-800">
              {content.navOverview}
            </a>
            <a href="#workflow" className="hover:text-emerald-800">
              {content.navWorkflow}
            </a>
            <a href="#safety" className="hover:text-emerald-800">
              {content.navSafety}
            </a>
          </nav>

          <button
            type="button"
            onClick={toggleLanguage}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-900 hover:bg-emerald-100"
          >
            <Globe className="w-4 h-4" />
            <span>{content.langToggleLabel}</span>
          </button>
        </div>
      </header>

      <main className="flex-1">
        <section id="overview" className="bg-white border-b border-emerald-950/10">
          <div className="max-w-6xl mx-auto px-6 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 leading-[1.15]">
                {content.heroHeadline}
              </h1>

              <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-2xl">
                {content.heroBody}
              </p>

              <a
                href="#workflow"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800"
              >
                <span>{content.primaryAction}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-green-800 text-white p-8 space-y-6">
                <div className="w-12 h-12 rounded-xl bg-emerald-800 flex items-center justify-center">
                  <Sprout className="w-6 h-6 text-emerald-200" />
                </div>

                <div className="space-y-2">
                  <h2 className="text-xl font-semibold">AI Krishi Mitra</h2>
                  <p className="text-sm text-emerald-100/90">
                    {language === "en"
                      ? "English · हिन्दी · Architecture prepared for ଓଡ଼ିଆ (Odia)"
                      : "हिन्दी · English · ଓड़िया विस्तार के लिए तैयार"}
                  </p>
                </div>

                <div className="pt-4 border-t border-emerald-700 grid grid-cols-2 gap-4 text-sm">
                  <Link
                    to="/detect"
                    className="flex items-center gap-2 text-emerald-100 hover:text-white"
                  >
                    <Camera className="w-4 h-4 text-emerald-300" />
                    <span>{language === "en" ? "Leaf Scan" : "पत्ती स्कैन"}</span>
                  </Link>

                  <div className="flex items-center gap-2 text-emerald-100">
                    <MessageSquare className="w-4 h-4 text-emerald-300" />
                    <span>{language === "en" ? "Guided Chat" : "कृषि चैट"}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="workflow" className="max-w-6xl mx-auto px-6 py-16">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-8">
            {content.workflowHeading}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.steps.map((step) => (
              <div
                key={step.title}
                className="bg-white rounded-xl border border-slate-200 p-6 space-y-3"
              >
                <h3 className="text-lg font-semibold text-emerald-900">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="safety" className="max-w-6xl mx-auto px-6 pb-20">
          <div className="bg-emerald-50/70 border border-emerald-200/80 rounded-2xl p-8 md:p-10 space-y-6">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-emerald-700" />
              <h2 className="text-xl md:text-2xl font-bold text-slate-900">
                {content.safetyHeading}
              </h2>
            </div>

            <ul className="space-y-3 text-sm md:text-base text-slate-700 list-disc pl-5">
              {content.safetyPoints.map((point) => (
                <li key={point} className="leading-relaxed">
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-slate-200 py-6">
        <div className="max-w-6xl mx-auto px-6 text-xs text-slate-500">
          {content.footerNote}
        </div>
      </footer>
    </div>
  );
}

function DiseaseInformation({
  disease,
}: {
  disease: string;
}) {
  const [language, setLanguage] = useState<Language>("en");

  const diseaseKey = disease.toLowerCase().replace(/_/g, " ").trim();
  const guide = DISEASE_GUIDES[diseaseKey];

  if (!guide) {
    return (
      <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4">
        <div className="flex items-center gap-2 text-amber-900">
          <ShieldAlert size={20} />
          <h3 className="font-semibold">Disease guide unavailable</h3>
        </div>
        <p className="mt-2 text-sm text-slate-700">
          Detailed verified information for this prediction has not been
          added yet. Please consult a local agricultural expert.
        </p>
      </div>
    );
  }

  const isHindi = language === "hi";

  const symptoms = isHindi ? guide.hindiSymptoms : guide.symptoms;
  const spread = isHindi ? guide.hindiSpread : guide.spread;
  const prevention = isHindi
    ? guide.hindiPrevention
    : guide.prevention;

  return (
    <div className="mt-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
        <div className="flex items-center gap-2">
          <Leaf className="text-green-700" size={23} />
          <h3 className="text-xl font-bold text-slate-900">
            {isHindi ? "रोग की विस्तृत जानकारी" : "Disease Information"}
          </h3>
        </div>

        <button
          type="button"
          onClick={() =>
            setLanguage((prev) => (prev === "en" ? "hi" : "en"))
          }
          className="rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-sm font-medium text-green-800 hover:bg-green-100"
        >
          <Globe size={15} className="mr-2 inline" />
          {isHindi ? "English" : "हिन्दी"}
        </button>
      </div>

      <div className="rounded-xl border border-green-200 bg-green-50 p-5">
        <h4 className="text-xl font-bold text-green-900">
          {isHindi ? guide.hindiName : guide.name}
        </h4>

        <p className="mt-1 text-xs text-green-800">
          Scientific name: {guide.scientificName}
        </p>

        <p className="mt-3 text-sm leading-relaxed text-slate-700">
          {isHindi ? guide.hindiCause : guide.cause}
        </p>
      </div>

      <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
        <div className="flex items-center gap-2">
          <Bug className="text-amber-800" size={21} />
          <h4 className="font-bold text-amber-900">
            {isHindi ? "सामान्य लक्षण" : "Common Symptoms"}
          </h4>
        </div>

        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
          {symptoms.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="rounded-xl border border-blue-200 bg-blue-50 p-5">
        <div className="flex items-center gap-2">
          <Droplets className="text-blue-800" size={21} />
          <h4 className="font-bold text-blue-900">
            {isHindi ? "कारण और फैलाव" : "Causes and Spread"}
          </h4>
        </div>

        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
          {spread.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="rounded-xl border border-green-200 bg-green-50 p-5">
        <div className="flex items-center gap-2">
          <ShieldCheck className="text-green-800" size={21} />
          <h4 className="font-bold text-green-900">
            {isHindi ? "रोकथाम और प्रबंधन" : "Prevention and Management"}
          </h4>
        </div>

        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
          {prevention.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
        <div className="flex items-center gap-2">
          <ShieldAlert className="text-slate-700" size={21} />
          <h4 className="font-bold text-slate-900">
            {isHindi ? "विशेषज्ञ से पुष्टि करें" : "Expert Verification"}
          </h4>
        </div>

        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {isHindi
            ? "एआई का परिणाम प्रारंभिक अनुमान है, अंतिम निदान नहीं। कोई भी कीटनाशक या फफूंदनाशक इस्तेमाल करने से पहले स्थानीय कृषि विशेषज्ञ या नजदीकी KVK से सलाह लें।"
            : "AI predictions are preliminary, not a confirmed diagnosis. Consult a qualified agricultural expert or your nearest KVK before applying any pesticide or fungicide."}
        </p>
      </div>
    </div>
  );
}

function CropScanPage() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [cameraOn, setCameraOn] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<PredictionResult | null>(null);

  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (cameraOn && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
      videoRef.current.play().catch(() => {
        setError("Camera preview start nahi ho paya.");
      });
    }
  }, [cameraOn]);

  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((track) => track.stop());
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    setCameraOn(false);
  };

  const startCamera = async () => {
    setError("");

    if (!navigator.mediaDevices?.getUserMedia) {
      setError("Camera is not supported. Please use HTTPS or localhost.");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: "environment" } },
        audio: false,
      });

      streamRef.current = stream;
      setCameraOn(true);
    } catch {
      setError(
        "Camera access nahi mila. Browser settings mein camera permission allow karein."
      );
    }
  };

  const capturePhoto = () => {
    const video = videoRef.current;

    if (!video || video.videoWidth === 0) {
      setError("Camera abhi ready nahi hai. Thoda wait karein.");
      return;
    }

    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const context = canvas.getContext("2d");

    if (!context) {
      setError("Photo capture nahi ho payi.");
      return;
    }

    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob(
      (blob) => {
        if (!blob) {
          setError("Photo capture nahi ho payi.");
          return;
        }

        const photo = new File([blob], "crop-leaf.jpg", {
          type: "image/jpeg",
        });

        if (preview) URL.revokeObjectURL(preview);

        setFile(photo);
        setPreview(URL.createObjectURL(photo));
        setResult(null);
        setError("");
        stopCamera();
      },
      "image/jpeg",
      0.92
    );
  };

  const handleFile = (selectedFile?: File) => {
    if (!selectedFile) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(selectedFile.type)) {
      setError("Only JPG, PNG aur WEBP images allowed hain.");
      return;
    }

    if (selectedFile.size > 10 * 1024 * 1024) {
      setError("Image size 10 MB se kam honi chahiye.");
      return;
    }

    if (preview) URL.revokeObjectURL(preview);

    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
    setResult(null);
    setError("");
    stopCamera();
  };

  const resetPhoto = () => {
    if (preview) URL.revokeObjectURL(preview);

    setFile(null);
    setPreview(null);
    setResult(null);
    setError("");

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const analyzeImage = async () => {
    if (!file) {
      setError("Pehle crop ki image select ya capture karein.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch(
        "https://console-thunder-drill-surrounding.trycloudflare.com/predict",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || data.detail || data.error || "Prediction failed."
        );
      }

      if (!data.predicted_disease) {
        throw new Error("Server response mein disease prediction nahi mila.");
      }

      setResult(data as PredictionResult);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Server se connection nahi ho paya."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100 text-green-700">
            <Leaf size={32} />
          </div>

          <h1 className="text-3xl font-bold text-slate-900">
            Crop Disease Detection
          </h1>

          <p className="mt-2 text-slate-600">
            Capture or upload a crop leaf image for AI analysis.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          {!preview && !cameraOn && (
            <div className="grid gap-4 sm:grid-cols-2">
              <button
                type="button"
                onClick={startCamera}
                className="flex flex-col items-center rounded-xl border-2 border-green-600 p-8 text-green-700 transition hover:bg-green-50"
              >
                <Camera size={36} />
                <span className="mt-3 font-semibold">Open Camera</span>
                <span className="mt-1 text-sm">Take a live photo</span>
              </button>

              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="flex flex-col items-center rounded-xl border-2 border-dashed border-slate-300 p-8 text-slate-700 transition hover:bg-slate-50"
              >
                <Upload size={36} />
                <span className="mt-3 font-semibold">Upload Image</span>
                <span className="mt-1 text-sm">Choose from device</span>
              </button>
            </div>
          )}

          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={(e) => handleFile(e.target.files?.[0])}
          />

          {cameraOn && (
            <div>
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full max-h-[60vh] rounded-xl bg-black object-contain"
              />

              <div className="mt-4 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={capturePhoto}
                  className="flex items-center gap-2 rounded-lg bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700"
                >
                  <Camera size={20} />
                  Capture Photo
                </button>

                <button
                  type="button"
                  onClick={stopCamera}
                  className="flex items-center gap-2 rounded-lg border px-6 py-3"
                >
                  <X size={20} />
                  Close Camera
                </button>
              </div>
            </div>
          )}

          {preview && (
            <div>
              <img
                src={preview}
                alt="Selected crop leaf"
                className="mx-auto max-h-96 w-full rounded-xl bg-slate-50 object-contain"
              />

              <p className="mt-2 text-center text-sm text-slate-500">
                Selected: {file?.name}
              </p>

              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={resetPhoto}
                  disabled={loading}
                  className="flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-3 font-medium hover:bg-slate-50 disabled:opacity-50"
                >
                  <RefreshCw size={18} />
                  Retake / Change
                </button>

                <button
                  type="button"
                  onClick={analyzeImage}
                  disabled={loading}
                  className="flex items-center gap-2 rounded-lg bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700 disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <Loader2 className="animate-spin" size={20} />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Leaf size={20} />
                      Analyze Crop
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {error && (
            <div className="mt-5 flex items-start gap-2 rounded-lg bg-red-50 p-4 text-sm text-red-700">
              <AlertCircle size={20} className="shrink-0" />
              <span>{error}</span>
            </div>
          )}
        </div>

        {result && (
          <div className="mt-6 rounded-2xl border border-green-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-2">
              <ShieldCheck className="text-green-700" size={24} />
              <h2 className="text-xl font-bold text-slate-900">
                Analysis Result
              </h2>
            </div>

            <p className="mt-4 text-sm text-slate-500">
              Predicted Disease
            </p>

            <p className="mt-1 text-2xl font-bold text-green-700">
              {result.predicted_disease.replace(/_/g, " ")}
            </p>

            <div className="mt-4">
              <div className="mb-2 flex justify-between text-sm">
                <span>Confidence</span>
                <span className="font-semibold">
                  {Number(result.confidence).toFixed(2)}%
                </span>
              </div>

              <div className="h-3 overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-green-600 transition-all"
                  style={{
                    width: `${Math.min(
                      100,
                      Math.max(0, Number(result.confidence))
                    )}%`,
                  }}
                />
              </div>
            </div>

            <div className="mt-5">
              <p className="text-sm text-slate-500">Detection Status</p>
              <p className="mt-1 font-semibold text-slate-800">
                {result.status?.replace(/_/g, " ")}
              </p>
            </div>

            <div className="mt-4 rounded-lg bg-green-50 p-4">
              <h3 className="font-semibold text-green-900">
                Recommendation
              </h3>
              <p className="mt-1 text-sm text-slate-700">
                {result.recommendation}
              </p>
            </div>

            <DiseaseInformation disease={result.predicted_disease} />

            {result.top_predictions?.length > 0 && (
              <div className="mt-6">
                <h3 className="mb-3 font-semibold">Top 3 Predictions</h3>

                <div className="space-y-3">
                  {result.top_predictions.map((prediction, index) => (
                    <div
                      key={`${prediction.disease}-${index}`}
                      className="flex items-center justify-between gap-3 border-b border-slate-100 pb-2"
                    >
                      <span className="text-sm text-slate-700">
                        {index + 1}. {prediction.disease.replace(/_/g, " ")}
                      </span>

                      <span className="whitespace-nowrap text-sm font-semibold">
                        {Number(prediction.confidence).toFixed(2)}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <p className="mt-5 text-xs leading-relaxed text-slate-500">
              AI predictions are preliminary. Verify uncertain results with a
              qualified agricultural expert before taking action.
            </p>
          </div>
        )}

        <div className="mt-6">
          <Link to="/" className="text-emerald-700 underline">
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<InitialLandingScreen />} />
      <Route path="/detect" element={<CropScanPage />} />
      <Route path="*" element={<InitialLandingScreen />} />
    </Routes>
  );
}
*/



//import React, { useEffect, useRef, useState } from "react";
//import { ... } from "react";
import { useState, useEffect, useRef } from "react";
//import React from "react";
import {
  Camera,
  Upload,
  X,
  RefreshCw,
  Leaf,
  Loader2,
  AlertCircle,
  Sprout,
  Globe,
  ArrowRight,
  MessageSquare,
  ShieldCheck,
  Bug,
  Droplets,
  ShieldAlert,
  HeartPulse,
} from "lucide-react";
//import { Link, Routes, Route } from "react-router-dom";
//import { Link, Routes, Route } from "react-router-dom";
import { Link, Routes, Route, useLocation } from "react-router-dom";
import KrishiChatAssistance from "./components/KrishiChatAssistant";
import DetectionHistory from "./components/DetectionHistory";
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

type Language = "en" | "hi";

type PredictionResult = {
  success: boolean;
  predicted_disease: string;
  confidence: number;
  status: string;
  recommendation: string;
  /*top_predictions: {
    disease: string;
    confidence: number;
  }[];*/

  top_predictions: {
    disease?: string;
    display_name?: string;
    class_code?: string;
    confidence: number;
  }[];
};

type DiseaseGuide = {
  name: string;
  hindiName: string;
  scientificName: string;
  cause: string;
  hindiCause: string;
  symptoms: string[];
  hindiSymptoms: string[];
  spread: string[];
  hindiSpread: string[];
  prevention: string[];
  hindiPrevention: string[];
};

const DISEASE_GUIDES: Record<string, DiseaseGuide> = {
  "bacterial spot": {
    name: "Bacterial Spot",
    hindiName: "बैक्टीरियल स्पॉट (जीवाणु धब्बा रोग)",
    scientificName: "Xanthomonas species",
    cause:
      "Bacterial spot is caused by plant-pathogenic Xanthomonas bacteria. It can affect tomato leaves, stems and fruits.",
    hindiCause:
      "यह रोग Xanthomonas समूह के रोगजनक जीवाणुओं के कारण होता है। यह टमाटर की पत्तियों, तनों और फलों को प्रभावित कर सकता है।",
    symptoms: [
      "Small dark, water-soaked spots on leaves.",
      "Spots may develop yellow edges or merge into larger damaged areas.",
      "Raised, rough or scabby spots may appear on fruits.",
      "Severely affected leaves may turn yellow and fall.",
    ],
    hindiSymptoms: [
      "पत्तियों पर छोटे, गहरे और पानी जैसे गीले धब्बे दिखाई देना।",
      "धब्बों के आसपास पीला किनारा बनना या कई धब्बों का मिल जाना।",
      "फलों पर उभरे हुए, खुरदरे या पपड़ी जैसे धब्बे बनना।",
      "अधिक प्रभावित पत्तियों का पीला होकर गिरना।",
    ],
    spread: [
      "Rain splash and overhead irrigation.",
      "Handling wet infected plants.",
      "Contaminated seeds, seedlings or plant material.",
      "Warm, wet and humid conditions.",
    ],
    hindiSpread: [
      "बारिश की बूंदों और ऊपर से सिंचाई करने से।",
      "गीले संक्रमित पौधों को छूने या संभालने से।",
      "संक्रमित बीज, पौध और पौधों की सामग्री से।",
      "गर्म और नम मौसम में रोग फैलने की संभावना बढ़ती है।",
    ],
    prevention: [
      "Use healthy seeds and disease-free seedlings.",
      "Avoid overhead irrigation and working with wet plants.",
      "Remove badly infected plant debris safely.",
      "Maintain spacing and good airflow between plants.",
      "Ask an agricultural expert about locally approved control options before using any product.",
    ],
    hindiPrevention: [
      "स्वस्थ बीज और रोग-मुक्त पौध का उपयोग करें।",
      "पत्तियों के ऊपर से पानी डालने और गीले पौधों को छूने से बचें।",
      "अधिक संक्रमित पौधों के अवशेषों को सुरक्षित तरीके से हटाएँ।",
      "पौधों के बीच उचित दूरी और हवा का आवागमन बनाए रखें।",
      "किसी भी नियंत्रण उत्पाद के उपयोग से पहले कृषि विशेषज्ञ से सलाह लें।",
    ],
  },

  "early blight": {
    name: "Early Blight",
    hindiName: "अर्ली ब्लाइट (शुरुआती झुलसा रोग)",
    scientificName: "Alternaria linariae (formerly Alternaria solani)",
    cause:
      "Early blight is a fungal disease commonly associated with Alternaria species. It often affects older leaves first.",
    hindiCause:
      "यह एक फफूंदजनित रोग है, जो मुख्य रूप से Alternaria समूह की फफूंद से होता है। इसके लक्षण अक्सर पुरानी पत्तियों पर पहले दिखाई देते हैं।",
    symptoms: [
      "Brown spots with circular, target-like rings on older leaves.",
      "Yellowing around infected areas.",
      "Leaf damage may progress from lower leaves upward.",
      "Dark, sunken lesions may sometimes appear near the stem end of fruits.",
    ],
    hindiSymptoms: [
      "पुरानी पत्तियों पर गोलाकार छल्लों वाले भूरे धब्बे बनना।",
      "संक्रमित धब्बों के आसपास पीलापन दिखाई देना।",
      "रोग का असर नीचे की पत्तियों से ऊपर की ओर बढ़ सकता है।",
      "फलों के डंठल वाले हिस्से के पास गहरे धँसे हुए धब्बे बन सकते हैं।",
    ],
    spread: [
      "Fungal spores spread through wind and rain splash.",
      "Infected crop debris can carry the fungus.",
      "Warm weather with leaf wetness encourages infection.",
      "Plant stress and poor nutrition can increase susceptibility.",
    ],
    hindiSpread: [
      "फफूंद के बीजाणु हवा और बारिश की बूंदों से फैल सकते हैं।",
      "संक्रमित फसल अवशेषों में फफूंद बनी रह सकती है।",
      "गर्म मौसम और पत्तियों पर नमी रोग को बढ़ावा देते हैं।",
      "पौधों में तनाव और पोषण की कमी से संवेदनशीलता बढ़ सकती है।",
    ],
    prevention: [
      "Remove infected lower leaves when practical.",
      "Rotate tomato crops with non-solanaceous crops.",
      "Avoid overhead watering.",
      "Maintain balanced nutrition and suitable plant spacing.",
      "Use only locally approved disease-control products according to their label and expert advice.",
    ],
    hindiPrevention: [
      "संभव हो तो संक्रमित निचली पत्तियों को सावधानी से हटाएँ।",
      "टमाटर के बाद ऐसी फसल लगाएँ जो इसी रोग समूह की मेजबान न हो।",
      "पत्तियों के ऊपर से सिंचाई करने से बचें।",
      "संतुलित पोषण और पौधों के बीच उचित दूरी बनाए रखें।",
      "रोग नियंत्रण उत्पाद का उपयोग केवल स्थानीय स्वीकृति, लेबल और विशेषज्ञ की सलाह के अनुसार करें।",
    ],
  },

  "late blight": {
    name: "Late Blight",
    hindiName: "लेट ब्लाइट (पछेती झुलसा रोग)",
    scientificName: "Phytophthora infestans",
    cause:
      "Late blight is a destructive disease caused by the oomycete Phytophthora infestans. It can affect tomato and potato crops.",
    hindiCause:
      "यह रोग Phytophthora infestans नामक रोगजनक के कारण होता है। यह टमाटर और आलू दोनों की फसल को प्रभावित कर सकता है।",
    symptoms: [
      "Irregular dark brown or black patches on leaves.",
      "Water-soaked lesions, especially during humid weather.",
      "White growth may appear around infected leaf areas under humid conditions.",
      "Brown, firm lesions can develop on tomato fruits.",
    ],
    hindiSymptoms: [
      "पत्तियों पर अनियमित गहरे भूरे या काले धब्बे दिखाई देना।",
      "नमी वाले मौसम में पानी जैसे गीले धब्बे बनना।",
      "अधिक नमी में संक्रमित पत्तियों के आसपास सफेद वृद्धि दिखाई देना।",
      "टमाटर के फलों पर भूरे और कठोर धब्बे बनना।",
    ],
    spread: [
      "High humidity and prolonged leaf wetness.",
      "Wind and rain splash can spread spores.",
      "Infected plants, volunteer plants and potato sources may carry the pathogen.",
      "Cool to moderate temperatures with wet conditions can favour rapid disease development.",
    ],
    hindiSpread: [
      "अधिक नमी और लंबे समय तक पत्तियों का गीला रहना।",
      "हवा और बारिश की बूंदों से रोग के बीजाणु फैल सकते हैं।",
      "संक्रमित पौधों और आलू के संक्रमित स्रोतों से रोग फैल सकता है।",
      "ठंडे से मध्यम तापमान और गीली परिस्थितियों में रोग तेजी से बढ़ सकता है।",
    ],
    prevention: [
      "Remove and safely dispose of infected plant parts.",
      "Avoid overhead watering; water near the soil.",
      "Maintain proper spacing and airflow between plants.",
      "Avoid working among wet plants.",
      "Seek prompt local agricultural advice if late blight is suspected because it can spread quickly.",
    ],
    hindiPrevention: [
      "संक्रमित पौधों के हिस्सों को हटाकर सुरक्षित तरीके से नष्ट करें।",
      "पत्तियों के ऊपर से पानी डालने से बचें और जड़ों के पास सिंचाई करें।",
      "पौधों के बीच उचित दूरी और हवा का आवागमन बनाए रखें।",
      "गीले पौधों के बीच काम करने से बचें।",
      "लेट ब्लाइट का संदेह होने पर जल्दी स्थानीय कृषि विशेषज्ञ से सलाह लें क्योंकि यह तेजी से फैल सकता है।",
    ],
  },

  "leaf mold": {
    name: "Leaf Mold",
    hindiName: "लीफ मोल्ड (पत्ती फफूंदी)",
    scientificName: "Passalora fulva (formerly Fulvia fulva)",
    cause:
      "Tomato leaf mold is a fungal disease caused by Passalora fulva. It is especially favoured by high humidity and poor air circulation.",
    hindiCause:
      "टमाटर का लीफ मोल्ड Passalora fulva नामक फफूंद के कारण होता है। अधिक नमी और हवा का कम आवागमन इसके फैलाव को बढ़ा सकता है।",
    symptoms: [
      "Pale green or yellow patches on the upper leaf surface.",
      "Olive-green to brown velvety fungal growth on the underside of leaves.",
      "Affected leaves may curl, dry and fall.",
      "Severe infection can reduce plant growth and fruit production.",
    ],
    hindiSymptoms: [
      "पत्तियों की ऊपरी सतह पर हल्के हरे या पीले धब्बे बनना।",
      "पत्तियों की निचली सतह पर जैतूनी-हरे या भूरे रंग की मखमली फफूंद दिखाई देना।",
      "प्रभावित पत्तियों का मुड़ना, सूखना और गिरना।",
      "गंभीर संक्रमण से पौधे की वृद्धि और फल उत्पादन कम हो सकता है।",
    ],
    spread: [
      "Fungal spores spread through air and water splash.",
      "High humidity encourages spore germination.",
      "Dense planting and poor ventilation favour infection.",
      "Infected plant debris can act as a source of infection.",
    ],
    hindiSpread: [
      "फफूंद के बीजाणु हवा और पानी की बूंदों से फैल सकते हैं।",
      "अधिक नमी में बीजाणु आसानी से अंकुरित हो सकते हैं।",
      "घने पौधे और हवा का कम आवागमन रोग को बढ़ावा देते हैं।",
      "संक्रमित पौधों के अवशेष संक्रमण का स्रोत बन सकते हैं।",
    ],
    prevention: [
      "Improve ventilation and avoid overcrowding.",
      "Water near the soil instead of wetting leaves.",
      "Remove infected leaves and crop debris carefully.",
      "Use healthy seedlings and suitable resistant varieties where available.",
      "Get local expert advice before choosing a disease-control product.",
    ],
    hindiPrevention: [
      "पौधों के बीच हवा का आवागमन बढ़ाएँ और बहुत घना रोपण न करें।",
      "पत्तियों को गीला करने के बजाय जड़ों के पास पानी दें।",
      "संक्रमित पत्तियों और फसल अवशेषों को सावधानी से हटाएँ।",
      "स्वस्थ पौध और उपलब्ध होने पर उपयुक्त प्रतिरोधी किस्मों का उपयोग करें।",
      "रोग नियंत्रण उत्पाद चुनने से पहले स्थानीय विशेषज्ञ से सलाह लें।",
    ],
  },

  "septoria leaf spot": {
    name: "Septoria Leaf Spot",
    hindiName: "सेप्टोरिया लीफ स्पॉट (पत्ती धब्बा रोग)",
    scientificName: "Septoria lycopersici",
    cause:
      "Septoria leaf spot is a fungal disease caused by Septoria lycopersici. It commonly starts on lower, older tomato leaves.",
    hindiCause:
      "यह रोग Septoria lycopersici नामक फफूंद के कारण होता है। इसके लक्षण अक्सर टमाटर की निचली और पुरानी पत्तियों पर शुरू होते हैं।",
    symptoms: [
      "Many small, circular spots on leaves.",
      "Spots often have light grey or tan centres with dark borders.",
      "Tiny dark fruiting bodies may be visible inside spots.",
      "Leaves may turn yellow, dry and fall in severe cases.",
    ],
    hindiSymptoms: [
      "पत्तियों पर अनेक छोटे और गोल धब्बे दिखाई देना।",
      "धब्बों का बीच का भाग हल्का धूसर या भूरा और किनारा गहरा होना।",
      "धब्बों के अंदर छोटे काले बिंदु दिखाई दे सकते हैं।",
      "गंभीर स्थिति में पत्तियाँ पीली होकर सूख सकती हैं और गिर सकती हैं।",
    ],
    spread: [
      "Rain splash and irrigation water.",
      "Infected plant debris can carry the fungus.",
      "Handling plants when wet can help spread infection.",
      "Warm, wet weather encourages disease development.",
    ],
    hindiSpread: [
      "बारिश की बूंदों और सिंचाई के पानी से।",
      "संक्रमित पौधों के अवशेषों में फफूंद बनी रह सकती है।",
      "गीले पौधों को छूने से संक्रमण फैल सकता है।",
      "गर्म और नम मौसम रोग के विकास को बढ़ावा देता है।",
    ],
    prevention: [
      "Remove badly affected lower leaves carefully.",
      "Keep tomato plants properly spaced.",
      "Avoid overhead irrigation and prolonged leaf wetness.",
      "Remove infected crop debris after harvest.",
      "Rotate crops and use healthy planting material.",
    ],
    hindiPrevention: [
      "अधिक प्रभावित निचली पत्तियों को सावधानी से हटाएँ।",
      "टमाटर के पौधों के बीच उचित दूरी रखें।",
      "ऊपर से सिंचाई और पत्तियों को लंबे समय तक गीला रखने से बचें।",
      "कटाई के बाद संक्रमित फसल अवशेषों को हटा दें।",
      "फसल चक्र अपनाएँ और स्वस्थ पौध सामग्री का उपयोग करें।",
    ],
  },

  "spider mites two-spotted spider mite": {
    name: "Spider Mites (Two-Spotted Spider Mite)",
    hindiName: "स्पाइडर माइट्स (दो धब्बों वाला मकड़ी का सूक्ष्म कीट)",
    scientificName: "Tetranychus urticae",
    cause:
      "Spider mites are tiny plant-feeding arachnids, not fungi or bacteria. They feed on leaf cells and can multiply quickly in hot, dry conditions.",
    hindiCause:
      "स्पाइडर माइट बहुत छोटे पौधा-भक्षी जीव हैं। ये फफूंद या बैक्टीरिया नहीं हैं। ये पत्तियों की कोशिकाओं से भोजन लेते हैं और गर्म तथा शुष्क मौसम में तेजी से बढ़ सकते हैं।",
    symptoms: [
      "Fine pale or yellow speckling on leaves.",
      "Leaves may develop a bronze or dusty appearance.",
      "Fine webbing may appear on the underside of leaves or between plant parts.",
      "Severe infestations can cause leaf drying and drop.",
    ],
    hindiSymptoms: [
      "पत्तियों पर बहुत छोटे हल्के पीले या सफेद बिंदु दिखाई देना।",
      "पत्तियों का कांस्य रंग का या धूल जैसा दिखना।",
      "पत्तियों की निचली सतह या पौधों के बीच महीन जाला दिखाई देना।",
      "अधिक प्रकोप में पत्तियाँ सूखकर गिर सकती हैं।",
    ],
    spread: [
      "Mites can move between nearby plants.",
      "Wind can carry small mites or webbing to other plants.",
      "Hot and dry weather often favours rapid multiplication.",
      "Dusty conditions and broad-spectrum insecticide use can sometimes worsen mite problems by reducing natural enemies.",
    ],
    hindiSpread: [
      "माइट पास के पौधों तक पहुँच सकते हैं।",
      "हवा से छोटे माइट या उनका जाला दूसरे पौधों तक जा सकता है।",
      "गर्म और शुष्क मौसम में इनकी संख्या तेजी से बढ़ सकती है।",
      "धूल भरी स्थिति और बिना जरूरत व्यापक असर वाले कीटनाशकों का उपयोग प्राकृतिक शत्रुओं को कम करके समस्या बढ़ा सकता है।",
    ],
    prevention: [
      "Inspect the underside of leaves regularly.",
      "Remove heavily infested leaves when practical.",
      "Reduce dust around plants and maintain suitable crop care.",
      "Protect beneficial predatory mites and insects.",
      "Use only a locally approved mite-control option after expert advice and label verification.",
    ],
    hindiPrevention: [
      "पत्तियों की निचली सतह की नियमित जाँच करें।",
      "जहाँ संभव हो, बहुत अधिक प्रभावित पत्तियों को हटाएँ।",
      "पौधों के आसपास धूल कम रखें और उचित देखभाल करें।",
      "माइट खाने वाले लाभकारी कीटों और जीवों की रक्षा करें।",
      "माइट नियंत्रण उत्पाद का उपयोग केवल स्थानीय विशेषज्ञ की सलाह और लेबल की पुष्टि के बाद करें।",
    ],
  },

  "target spot": {
    name: "Target Spot",
    hindiName: "टारगेट स्पॉट (लक्ष्याकार धब्बा रोग)",
    scientificName: "Corynespora cassiicola",
    cause:
      "Target spot is a fungal disease associated with Corynespora cassiicola. It can affect leaves, stems and fruit under favourable conditions.",
    hindiCause:
      "टारगेट स्पॉट Corynespora cassiicola नामक फफूंद से जुड़ा रोग है। अनुकूल परिस्थितियों में यह पत्तियों, तनों और फलों को प्रभावित कर सकता है।",
    symptoms: [
      "Brown circular lesions with concentric rings.",
      "Spots may have yellow margins.",
      "Lesions can enlarge and merge, causing leaf blight.",
      "Dark lesions may sometimes appear on stems or fruits.",
    ],
    hindiSymptoms: [
      "पत्तियों पर गोल भूरे धब्बे जिनमें एक के अंदर एक छल्ले दिखाई देते हैं।",
      "धब्बों के आसपास पीले किनारे बन सकते हैं।",
      "धब्बे बड़े होकर मिल सकते हैं और पत्तियाँ झुलस सकती हैं।",
      "तनों या फलों पर भी गहरे धब्बे दिखाई दे सकते हैं।",
    ],
    spread: [
      "Fungal spores spread through wind and rain splash.",
      "High humidity and prolonged leaf wetness favour infection.",
      "Infected crop debris can carry the pathogen.",
      "Dense crop growth can increase humidity around leaves.",
    ],
    hindiSpread: [
      "फफूंद के बीजाणु हवा और बारिश की बूंदों से फैल सकते हैं।",
      "अधिक नमी और पत्तियों का लंबे समय तक गीला रहना संक्रमण को बढ़ावा देता है।",
      "संक्रमित फसल अवशेष रोगजनक को बनाए रख सकते हैं।",
      "बहुत घनी फसल में पत्तियों के आसपास नमी बढ़ सकती है।",
    ],
    prevention: [
      "Maintain spacing and good air circulation.",
      "Avoid overhead irrigation where possible.",
      "Remove infected crop debris after harvest.",
      "Use healthy seedlings and practise crop rotation.",
      "Confirm the diagnosis with an expert because other leaf spots can look similar.",
    ],
    hindiPrevention: [
      "पौधों के बीच उचित दूरी और हवा का आवागमन बनाए रखें।",
      "जहाँ संभव हो, पत्तियों के ऊपर से सिंचाई न करें।",
      "कटाई के बाद संक्रमित फसल अवशेष हटा दें।",
      "स्वस्थ पौध का उपयोग करें और फसल चक्र अपनाएँ।",
      "विशेषज्ञ से रोग की पुष्टि कराएँ क्योंकि दूसरे पत्ती धब्बा रोग भी ऐसे दिख सकते हैं।",
    ],
  },

  "tomato yellow leaf curl virus": {
    name: "Tomato Yellow Leaf Curl Virus",
    hindiName: "टमाटर पीला पत्ती मुड़ने वाला वायरस रोग",
    scientificName: "Tomato yellow leaf curl virus (TYLCV) and related begomoviruses",
    cause:
      "This viral disease is caused by begomoviruses and is commonly transmitted by whiteflies. Several related viruses can cause similar symptoms.",
    hindiCause:
      "यह रोग Begomovirus समूह के वायरस से होता है। इसका प्रसार सामान्यतः सफेद मक्खी (Whitefly) के माध्यम से होता है। इससे मिलते-जुलते लक्षण दूसरे संबंधित वायरस भी पैदा कर सकते हैं।",
    symptoms: [
      "Upward curling and yellowing of young leaves.",
      "Leaves may become smaller and thicker.",
      "Plants may become stunted.",
      "Flower drop and reduced fruit setting may occur.",
    ],
    hindiSymptoms: [
      "नई पत्तियों का ऊपर की ओर मुड़ना और पीला होना।",
      "पत्तियों का छोटा और मोटा हो जाना।",
      "पौधों की वृद्धि रुक जाना या पौधे छोटे रह जाना।",
      "फूल गिरना और फल कम लगना।",
    ],
    spread: [
      "Whiteflies can transmit the virus while feeding on plants.",
      "Infected seedlings can introduce the virus into a field.",
      "Nearby infected host plants may act as virus sources.",
      "The virus does not spread simply because healthy plants touch infected leaves.",
    ],
    hindiSpread: [
      "सफेद मक्खी पौधे से रस चूसते समय वायरस फैला सकती है।",
      "संक्रमित पौध से खेत में वायरस आ सकता है।",
      "आसपास के संक्रमित मेजबान पौधे वायरस का स्रोत बन सकते हैं।",
      "केवल स्वस्थ पौधे का संक्रमित पत्ती को छूना वायरस फैलने का सामान्य तरीका नहीं है।",
    ],
    prevention: [
      "Use healthy seedlings and inspect them before transplanting.",
      "Monitor whiteflies regularly, especially on young leaves.",
      "Remove severely infected plants when advised by an expert.",
      "Manage weeds and alternate host plants around the crop.",
      "Use locally recommended integrated whitefly management. There is no curative treatment that removes a virus from an infected plant.",
    ],
    hindiPrevention: [
      "स्वस्थ पौध का उपयोग करें और रोपाई से पहले उनकी जाँच करें।",
      "विशेषकर नई पत्तियों पर सफेद मक्खी की नियमित निगरानी करें।",
      "विशेषज्ञ की सलाह पर अधिक संक्रमित पौधों को हटाएँ।",
      "खेत के आसपास खरपतवार और वैकल्पिक मेजबान पौधों का प्रबंधन करें।",
      "सफेद मक्खी के लिए स्थानीय रूप से सुझाई गई एकीकृत प्रबंधन विधियाँ अपनाएँ। संक्रमित पौधे से वायरस हटाने का कोई उपचार नहीं है।",
    ],
  },

  "tomato mosaic virus": {
    name: "Tomato Mosaic Virus",
    hindiName: "टमाटर मोज़ेक वायरस रोग",
    scientificName: "Tomato mosaic virus (ToMV)",
    cause:
      "Tomato mosaic virus is a viral disease that affects tomato plants. It can spread mechanically through contaminated hands, tools and plant material.",
    hindiCause:
      "टमाटर मोज़ेक वायरस एक विषाणुजनित रोग है। यह संक्रमित हाथों, औजारों और पौध सामग्री के संपर्क से फैल सकता है।",
    symptoms: [
      "Light and dark green mosaic patterns on leaves.",
      "Leaves may become distorted, narrow or curled.",
      "Plants may show reduced growth.",
      "Fruit ripening and fruit appearance may become uneven.",
    ],
    hindiSymptoms: [
      "पत्तियों पर हल्के और गहरे हरे रंग के मोज़ेक जैसे निशान बनना।",
      "पत्तियों का विकृत, संकरा या मुड़ा हुआ दिखाई देना।",
      "पौधों की वृद्धि कम हो सकती है।",
      "फलों का पकना और उनका रंग असमान हो सकता है।",
    ],
    spread: [
      "Contaminated hands and tools can transfer the virus.",
      "Infected seedlings and plant material can introduce infection.",
      "Plant-to-plant contact during handling can spread the virus.",
      "Some related viruses may also spread through contaminated seed or other routes.",
    ],
    hindiSpread: [
      "संक्रमित हाथों और औजारों से वायरस फैल सकता है।",
      "संक्रमित पौध और पौध सामग्री से रोग खेत में आ सकता है।",
      "पौधों की देखभाल के दौरान संक्रमित पौधे के संपर्क से फैलाव हो सकता है।",
      "कुछ संबंधित वायरस संक्रमित बीज या अन्य माध्यमों से भी फैल सकते हैं।",
    ],
    prevention: [
      "Use healthy seed and disease-free seedlings.",
      "Clean tools and wash hands between handling plants.",
      "Remove infected plants according to local agricultural advice.",
      "Avoid handling healthy plants immediately after infected plants.",
      "Choose resistant varieties where suitable and available. Viral diseases do not have a curative pesticide treatment.",
    ],
    hindiPrevention: [
      "स्वस्थ बीज और रोग-मुक्त पौध का उपयोग करें।",
      "औजारों को साफ रखें और पौधों को संभालने के बीच हाथ धोएँ।",
      "स्थानीय कृषि सलाह के अनुसार संक्रमित पौधों को हटाएँ।",
      "संक्रमित पौधों को छूने के तुरंत बाद स्वस्थ पौधों को न छुएँ।",
      "जहाँ उपलब्ध हो, उपयुक्त प्रतिरोधी किस्म चुनें। वायरस रोगों को ठीक करने वाली कोई कीटनाशक दवा नहीं होती।",
    ],
  },

  healthy: {
    name: "Healthy Tomato Plant",
    hindiName: "स्वस्थ टमाटर का पौधा",
    scientificName: "No disease detected by the model",
    cause:
      "The model classified the uploaded image as healthy. This means it did not identify one of its trained disease classes with the highest score. It does not guarantee that the entire plant is disease-free.",
    hindiCause:
      "मॉडल ने अपलोड की गई तस्वीर को स्वस्थ श्रेणी में रखा है। इसका अर्थ है कि प्रशिक्षित रोग श्रेणियों में से किसी रोग की तुलना में स्वस्थ श्रेणी को अधिक स्कोर मिला। इससे पूरे पौधे के रोग-मुक्त होने की गारंटी नहीं मिलती।",
    symptoms: [
      "Leaves are generally green and show normal growth.",
      "No obvious disease-like spots or lesions are visible in the submitted image.",
      "Stems appear firm and plant growth looks normal.",
      "New leaves and flowers develop normally when growing conditions are suitable.",
    ],
    hindiSymptoms: [
      "पत्तियाँ सामान्यतः हरी और सामान्य आकार की दिखाई देती हैं।",
      "दी गई तस्वीर में रोग जैसे स्पष्ट धब्बे या घाव दिखाई नहीं देते।",
      "तना मजबूत और पौधे की वृद्धि सामान्य दिखाई देती है।",
      "उचित परिस्थितियों में नई पत्तियाँ और फूल सामान्य रूप से विकसित होते हैं।",
    ],
    spread: [
      "This is a healthy classification, not a disease.",
      "Disease risk can still increase due to infected seedlings, pests or unsuitable growing conditions.",
      "Some problems may not be visible in a single photograph.",
    ],
    hindiSpread: [
      "यह स्वस्थ श्रेणी है, कोई रोग नहीं।",
      "संक्रमित पौध, कीट या अनुपयुक्त खेती की परिस्थितियों से भविष्य में रोग का खतरा बढ़ सकता है।",
      "कुछ समस्याएँ केवल एक तस्वीर में दिखाई नहीं देतीं।",
    ],
    prevention: [
      "Continue regular inspection of leaves, stems and fruits.",
      "Use clean irrigation water and avoid waterlogging.",
      "Maintain balanced nutrition and suitable spacing.",
      "Monitor pests and weeds regularly.",
      "Take another photo and seek expert advice if new symptoms appear.",
    ],
    hindiPrevention: [
      "पत्तियों, तनों और फलों की नियमित जाँच करते रहें।",
      "साफ सिंचाई जल का उपयोग करें और खेत में पानी जमा न होने दें।",
      "संतुलित पोषण और उचित दूरी बनाए रखें।",
      "कीटों और खरपतवार की नियमित निगरानी करें।",
      "नए लक्षण दिखाई देने पर दोबारा तस्वीर लें और विशेषज्ञ से सलाह लें।",
    ],
  },
};

function normalizeDiseaseKey(disease: string): string {
  return disease
    .replace(/^Tomato___/i, "")
    .replace(/_/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

const COPY: Record<
  Language,
  {
    brand: string;
    navOverview: string;
    navWorkflow: string;
    navSafety: string;
    langToggleLabel: string;
    heroHeadline: string;
    heroBody: string;
    primaryAction: string;
    workflowHeading: string;
    steps: { title: string; detail: string }[];
    safetyHeading: string;
    safetyPoints: string[];
    footerNote: string;
  }
> = {
  en: {
    brand: "AI Krishi Mitra",
    navOverview: "Overview",
    navWorkflow: "How It Works",
    navSafety: "Safety",
    langToggleLabel: "हिन्दी",
    heroHeadline: "Smart Crop Disease Detection & AI Farming Assistant",
    heroBody:
      "Built for Indian farmers to inspect crop leaf photos, review disease symptoms, and understand prevention guidance in plain English or Hindi.",
    primaryAction: "Explore Workflow",
    workflowHeading: "Three-Step Farmer Workflow",
    steps: [
      {
        title: "01. Capture Crop Leaf",
        detail:
          "Upload or capture a clear tomato leaf photo directly from mobile or desktop.",
      },
      {
        title: "02. CNN Leaf Classification",
        detail:
          "The current tomato vision model evaluates visible leaf patterns across its 10 trained classes.",
      },
      {
        title: "03. Agricultural Guidance",
        detail:
          "Review disease information, symptoms and prevention guidance in English or Hindi.",
      },
    ],
    safetyHeading: "Grounded Agricultural Safety Standards",
    safetyPoints: [
      "The current AI model supports 10 tomato classes only. It does not diagnose every crop or every disease.",
      "A confidence score is not the same as diagnostic accuracy. Predictions are preliminary.",
      "Do not apply pesticides or fungicides based only on an AI prediction. Follow local agricultural expert advice and product labels.",
      "Consult your local Krishi Vigyan Kendra (KVK) whenever diagnosis or treatment needs verification.",
    ],
    footerNote:
      "AI Krishi Mitra · Tomato Disease Detection & Agricultural Guidance",
  },
  hi: {
    brand: "एआई कृषि मित्र",
    navOverview: "परिचय",
    navWorkflow: "कार्य प्रणाली",
    navSafety: "सुरक्षा नियम",
    langToggleLabel: "English",
    heroHeadline: "स्मार्ट फसल रोग पहचान और एआई कृषि सहायक",
    heroBody:
      "किसानों के लिए सरल मंच जहाँ टमाटर की पत्ती की फोटो से संभावित रोग की पहचान और हिंदी या अंग्रेजी में रोकथाम की जानकारी मिलती है।",
    primaryAction: "कार्य प्रणाली देखें",
    workflowHeading: "किसानों के लिए तीन आसान चरण",
    steps: [
      {
        title: "01. पत्ती की फोटो लें",
        detail:
          "मोबाइल कैमरे या गैलरी से टमाटर की पत्ती की साफ तस्वीर अपलोड करें।",
      },
      {
        title: "02. एआई द्वारा रोग जांच",
        detail:
          "वर्तमान टमाटर मॉडल अपनी प्रशिक्षित 10 श्रेणियों में पत्ती के लक्षणों की जाँच करता है।",
      },
      {
        title: "03. कृषि संबंधी जानकारी",
        detail:
          "रोग की जानकारी, लक्षण और रोकथाम के सुझाव हिंदी या अंग्रेजी में पढ़ें।",
      },
    ],
    safetyHeading: "विश्वसनीय कृषि सुरक्षा मानक",
    safetyPoints: [
      "वर्तमान एआई मॉडल केवल टमाटर की 10 श्रेणियों को पहचानता है। यह हर फसल या हर रोग की पहचान नहीं कर सकता।",
      "Confidence score वास्तविक निदान की सटीकता के बराबर नहीं होता। एआई परिणाम प्रारंभिक अनुमान है।",
      "केवल एआई परिणाम के आधार पर कीटनाशक या फफूंदनाशक का उपयोग न करें। स्थानीय विशेषज्ञ की सलाह और उत्पाद के लेबल का पालन करें।",
      "रोग या उपचार की पुष्टि के लिए स्थानीय कृषि विज्ञान केंद्र (KVK) से सलाह लें।",
    ],
    footerNote: "एआई कृषि मित्र · टमाटर रोग पहचान और कृषि सहायता मंच",
  },
};

function InitialLandingScreen() {
  const [language, setLanguage] = useState<Language>("en");
  const content = COPY[language];

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "en" ? "hi" : "en"));
  };

  return (
    <div className="min-h-screen bg-[#f8faf8] text-slate-900 flex flex-col">
      {/* <header className="bg-white border-b border-emerald-950/10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
          <a
            href="#overview"
            className="text-lg font-bold tracking-tight text-emerald-900 whitespace-nowrap shrink-0 flex items-center gap-2"
          >
            <Sprout className="w-5 h-5 text-emerald-700" />
            <span>{content.brand}</span>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#overview" className="hover:text-emerald-800">
              {content.navOverview}
            </a>
            <a href="#workflow" className="hover:text-emerald-800">
              {content.navWorkflow}
            </a>
            <a href="#safety" className="hover:text-emerald-800">
              {content.navSafety}
            </a>
          </nav>

          <button
            type="button"
            onClick={toggleLanguage}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-900 hover:bg-emerald-100"
          >
            <Globe className="w-4 h-4" />
            <span>{content.langToggleLabel}</span>
          </button>
        </div>
      </header> */}
       

<header className="bg-white border-b border-emerald-950/10 sticky top-0 z-50">
  <div className="max-w-6xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
    <Link
      to="/"
      className="text-lg font-bold tracking-tight text-emerald-900 whitespace-nowrap flex items-center gap-2"
    >
      <Sprout className="w-5 h-5 text-emerald-700" />
      <span>{content.brand}</span>
    </Link>

    <nav className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-medium text-slate-600">
      <Link to="/" className="hover:text-emerald-800">
        Home
      </Link>

      <Link to="/detect" className="hover:text-emerald-800">
        {language === "en" ? "Detect Crop" : "फसल जांचें"}
      </Link>

      <Link
        to="/history"
        className="font-semibold text-emerald-700 hover:text-emerald-900"
      >
        {language === "en" ? "History" : "इतिहास"}
      </Link>

      <a href="#workflow" className="hover:text-emerald-800">
        {content.navWorkflow}
      </a>

      <a href="#safety" className="hover:text-emerald-800">
        {content.navSafety}
      </a>
    </nav>

    <button
      type="button"
      onClick={toggleLanguage}
      className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-900 hover:bg-emerald-100"
    >
      <Globe className="w-4 h-4" />
      <span>{content.langToggleLabel}</span>
    </button>
  </div>
</header>


      <main className="flex-1">
        <section id="overview" className="bg-white border-b border-emerald-950/10">
          <div className="max-w-6xl mx-auto px-6 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 leading-[1.15]">
                {content.heroHeadline}
              </h1>

              <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-2xl">
                {content.heroBody}
              </p>

              <a
                href="#workflow"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800"
              >
                <span>{content.primaryAction}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-green-800 text-white p-8 space-y-6">
                <div className="w-12 h-12 rounded-xl bg-emerald-800 flex items-center justify-center">
                  <Sprout className="w-6 h-6 text-emerald-200" />
                </div>

                <div className="space-y-2">
                  <h2 className="text-xl font-semibold">AI Krishi Mitra</h2>
                  <p className="text-sm text-emerald-100/90">
                    {language === "en"
                      ? "English · हिन्दी · Architecture prepared for ଓଡ଼ିଆ (Odia)"
                      : "हिन्दी · English · ଓଡ଼ିଆ भाषा विस्तार के लिए तैयार"}
                  </p>
                </div>

                <div className="pt-4 border-t border-emerald-700 grid grid-cols-2 gap-4 text-sm">
                  <Link
                    to="/detect"
                    className="flex items-center gap-2 text-emerald-100 hover:text-white"
                  >
                    <Camera className="w-4 h-4 text-emerald-300" />
                    <span>{language === "en" ? "Leaf Scan" : "पत्ती स्कैन"}</span>
                  </Link>

                  {/* <div className="flex items-center gap-2 text-emerald-100">
                    <MessageSquare className="w-4 h-4 text-emerald-300" />
                    <span>{language === "en" ? "Guided Chat" : "कृषि चैट"}</span>
                  </div> */}
                  <Link
                    to="/chat"
                    className="flex items-center gap-2 text-emerald-100 hover:text-white cursor-pointer"
                  >
                  <MessageSquare className="w-4 h-4 text-emerald-300" />
                   <span>{language === "en" ? "Guided Chat" : "कृषि चैट"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="workflow" className="max-w-6xl mx-auto px-6 py-16">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-8">
            {content.workflowHeading}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.steps.map((step) => (
              <div
                key={step.title}
                className="bg-white rounded-xl border border-slate-200 p-6 space-y-3"
              >
                <h3 className="text-lg font-semibold text-emerald-900">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="safety" className="max-w-6xl mx-auto px-6 pb-20">
          <div className="bg-emerald-50/70 border border-emerald-200/80 rounded-2xl p-8 md:p-10 space-y-6">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-emerald-700" />
              <h2 className="text-xl md:text-2xl font-bold text-slate-900">
                {content.safetyHeading}
              </h2>
            </div>

            <ul className="space-y-3 text-sm md:text-base text-slate-700 list-disc pl-5">
              {content.safetyPoints.map((point) => (
                <li key={point} className="leading-relaxed">
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-slate-200 py-6">
        <div className="max-w-6xl mx-auto px-6 text-xs text-slate-500">
          {content.footerNote}
        </div>
      </footer>
    </div>
  );
}

function DiseaseInformation({ disease }: { disease: string }) {
  const [language, setLanguage] = useState<Language>("en");

  const diseaseKey = normalizeDiseaseKey(disease);
  const guide = DISEASE_GUIDES[diseaseKey];

  if (!guide) {
    return (
      <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4">
        <div className="flex items-center gap-2 text-amber-900">
          <ShieldAlert size={20} />
          <h3 className="font-semibold">Disease guide unavailable</h3>
        </div>
        <p className="mt-2 text-sm text-slate-700">
          Detailed information for this prediction has not been added yet.
          Please consult a local agricultural expert.
        </p>
        <p className="mt-2 text-xs text-slate-600">
          Model label: {disease}
        </p>
      </div>
    );
  }

  const isHindi = language === "hi";
  const symptoms = isHindi ? guide.hindiSymptoms : guide.symptoms;
  const spread = isHindi ? guide.hindiSpread : guide.spread;
  const prevention = isHindi ? guide.hindiPrevention : guide.prevention;

  const isHealthy = diseaseKey === "healthy";

  return (
    <div className="mt-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
        <div className="flex items-center gap-2">
          <Leaf className="text-green-700" size={23} />
          <h3 className="text-xl font-bold text-slate-900">
            {isHindi ? "रोग की विस्तृत जानकारी" : "Disease Information"}
          </h3>
        </div>

        <button
          type="button"
          onClick={() =>
            setLanguage((prev) => (prev === "en" ? "hi" : "en"))
          }
          className="rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-sm font-medium text-green-800 hover:bg-green-100"
        >
          <Globe size={15} className="mr-2 inline" />
          {isHindi ? "English" : "हिन्दी"}
        </button>
      </div>

      <div
        className={`rounded-xl border p-5 ${
          isHealthy
            ? "border-green-300 bg-green-50"
            : "border-emerald-200 bg-emerald-50"
        }`}
      >
        <div className="flex items-center gap-2">
          {isHealthy ? (
            <HeartPulse className="text-green-700" size={24} />
          ) : (
            <Bug className="text-green-700" size={24} />
          )}
          <h4 className="text-xl font-bold text-green-900">
            {isHindi ? guide.hindiName : guide.name}
          </h4>
        </div>

        <p className="mt-2 text-xs text-green-800">
          {isHindi ? "वैज्ञानिक जानकारी" : "Scientific information"}:{" "}
          {guide.scientificName}
        </p>

        <p className="mt-3 text-sm leading-relaxed text-slate-700">
          {isHindi ? guide.hindiCause : guide.cause}
        </p>
      </div>

      <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
        <div className="flex items-center gap-2">
          <Bug className="text-amber-800" size={21} />
          <h4 className="font-bold text-amber-900">
            {isHindi ? "सामान्य लक्षण" : "Common Symptoms"}
          </h4>
        </div>

        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
          {symptoms.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="rounded-xl border border-blue-200 bg-blue-50 p-5">
        <div className="flex items-center gap-2">
          <Droplets className="text-blue-800" size={21} />
          <h4 className="font-bold text-blue-900">
            {isHindi ? "कारण और फैलाव" : "Causes and Spread"}
          </h4>
        </div>

        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
          {spread.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="rounded-xl border border-green-200 bg-green-50 p-5">
        <div className="flex items-center gap-2">
          <ShieldCheck className="text-green-800" size={21} />
          <h4 className="font-bold text-green-900">
            {isHindi
              ? isHealthy
                ? "पौधे की देखभाल"
                : "रोकथाम और प्रबंधन"
              : isHealthy
                ? "Plant Care"
                : "Prevention and Management"}
          </h4>
        </div>

        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
          {prevention.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
        <div className="flex items-center gap-2">
          <ShieldAlert className="text-slate-700" size={21} />
          <h4 className="font-bold text-slate-900">
            {isHindi ? "महत्वपूर्ण सावधानी" : "Important Safety Note"}
          </h4>
        </div>

        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {isHindi
            ? "एआई का परिणाम प्रारंभिक अनुमान है, अंतिम निदान नहीं। एक तस्वीर से पूरे पौधे की स्थिति की पुष्टि नहीं की जा सकती। किसी भी कीटनाशक या फफूंदनाशक का उपयोग करने से पहले स्थानीय कृषि विशेषज्ञ या नजदीकी KVK से सलाह लें। उत्पाद के लेबल और स्थानीय नियमों का पालन करें।"
            : "AI output is a preliminary prediction, not a confirmed diagnosis. One photograph cannot establish the condition of the entire plant. Consult a qualified agricultural expert or your nearest KVK before using any pesticide or fungicide. Follow the product label and local regulations."}
        </p>
      </div>
    </div>
  );
}

function CropScanPage() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [cameraOn, setCameraOn] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<PredictionResult | null>(null);
  

  const location = useLocation();

  // Restore previously selected detection from History
  useEffect(() => {
  const previousDetection = location.state?.previousDetection;
  const previousResult = previousDetection?.result;

  if (previousResult?.predicted_disease) {
    setResult(previousResult);
    setError("");
    setFile(null);
    setPreview(null);
    setCameraOn(false);
  }
}, [location.key]);

  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (cameraOn && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
      videoRef.current.play().catch(() => {
        setError("Camera preview start nahi ho paya.");
      });
    }
  }, [cameraOn]);

  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((track) => track.stop());
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    setCameraOn(false);
  };

  const startCamera = async () => {
    setError("");

    if (!navigator.mediaDevices?.getUserMedia) {
      setError("Camera is not supported. Please use HTTPS or localhost.");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: "environment" } },
        audio: false,
      });

      streamRef.current = stream;
      setCameraOn(true);
    } catch {
      setError(
        "Camera access nahi mila. Browser settings mein camera permission allow karein."
      );
    }
  };

  const capturePhoto = () => {
    const video = videoRef.current;

    if (!video || video.videoWidth === 0) {
      setError("Camera abhi ready nahi hai. Thoda wait karein.");
      return;
    }

    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const context = canvas.getContext("2d");

    if (!context) {
      setError("Photo capture nahi ho payi.");
      return;
    }

    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob(
      (blob) => {
        if (!blob) {
          setError("Photo capture nahi ho payi.");
          return;
        }

        const photo = new File([blob], "crop-leaf.jpg", {
          type: "image/jpeg",
        });

        if (preview) URL.revokeObjectURL(preview);

        setFile(photo);
        setPreview(URL.createObjectURL(photo));
        setResult(null);
        setError("");
        stopCamera();
      },
      "image/jpeg",
      0.92
    );
  };

  const handleFile = (selectedFile?: File) => {
    if (!selectedFile) return;

    if (
      !["image/jpeg", "image/png", "image/webp"].includes(selectedFile.type)
    ) {
      setError("Only JPG, PNG aur WEBP images allowed hain.");
      return;
    }

    if (selectedFile.size > 10 * 1024 * 1024) {
      setError("Image size 10 MB se kam honi chahiye.");
      return;
    }

    if (preview) URL.revokeObjectURL(preview);

    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
    setResult(null);
    setError("");
    stopCamera();
  };

  const resetPhoto = () => {
    if (preview) URL.revokeObjectURL(preview);

    setFile(null);
    setPreview(null);
    setResult(null);
    setError("");

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const analyzeImage = async () => {
    if (!file) {
      setError("Pehle crop ki image select ya capture karein.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

     /* const response = await fetch(
        "https://console-thunder-drill-surrounding.trycloudflare.com/predict",
        {
          method: "POST",
          body: formData,
        }
      )*/
    /*const response = await fetch(
      "https://suitable-freight-princeton-sympathy.trycloudflare.com/predict",
      {
        method: "POST",
        body: formData,
      }
    );*/
   /* const response = await fetch("http://localhost:8080/api/predict",{
           method: "POST",
            body: formData,
    });
     const data = await response.json();
      if (!response.ok) {
        throw new Error(
          data.message || data.detail || data.error || "Prediction failed."
        );
      }

      if (!data.predicted_disease) {
        throw new Error("Server response mein disease prediction nahi mila.");
      }*/

    const response = await fetch(`${API_BASE_URL}/api/predict`, {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.message || data.detail || data.error || "Prediction failed."
      );
    }

    if (!data.predicted_disease) {
      throw new Error("Server response mein disease prediction nahi mila.");
    }    

      //setResult(data as PredictionResult);
        // Save successful prediction in Detection History
  try {
  //  const historyItem = {
  //     id: Date.now(),
  //     predicted_disease: data.predicted_disease,
  //     confidence: data.confidence,
  //     date: new Date().toISOString(),
  //   };
    const historyItem = {
      id: Date.now(),
      predicted_disease: data.predicted_disease,
      confidence: data.confidence,
      date: new Date().toISOString(),

      // Save complete AI prediction for future restoration
        result: data as PredictionResult,
   };

  const oldHistory = JSON.parse(
    localStorage.getItem("krishi_detection_history") || "[]"
  );

  const updatedHistory = [historyItem, ...oldHistory].slice(0, 50);

  localStorage.setItem(
    "krishi_detection_history",
    JSON.stringify(updatedHistory)
  );
} catch (historyError) {
  console.error("History save error:", historyError);
}

setResult(data as PredictionResult);


    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Server se connection nahi ho paya."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100 text-green-700">
            <Leaf size={32} />
          </div>

          <h1 className="text-3xl font-bold text-slate-900">
            Tomato Disease Detection
          </h1>

          <p className="mt-2 text-slate-600">
            Capture or upload a tomato leaf image for AI analysis.
          </p>

          <p className="mt-2 text-xs text-slate-500">
            Current model: Tomato · 10 trained classes
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          {!preview && !cameraOn && (
            <div className="grid gap-4 sm:grid-cols-2">
              <button
                type="button"
                onClick={startCamera}
                className="flex flex-col items-center rounded-xl border-2 border-green-600 p-8 text-green-700 transition hover:bg-green-50"
              >
                <Camera size={36} />
                <span className="mt-3 font-semibold">Open Camera</span>
                <span className="mt-1 text-sm">Take a live photo</span>
              </button>

              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="flex flex-col items-center rounded-xl border-2 border-dashed border-slate-300 p-8 text-slate-700 transition hover:bg-slate-50"
              >
                <Upload size={36} />
                <span className="mt-3 font-semibold">Upload Image</span>
                <span className="mt-1 text-sm">Choose from device</span>
              </button>
            </div>
          )}

          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={(e) => handleFile(e.target.files?.[0])}
          />

          {cameraOn && (
            <div>
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full max-h-[60vh] rounded-xl bg-black object-contain"
              />

              <div className="mt-4 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={capturePhoto}
                  className="flex items-center gap-2 rounded-lg bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700"
                >
                  <Camera size={20} />
                  Capture Photo
                </button>

                <button
                  type="button"
                  onClick={stopCamera}
                  className="flex items-center gap-2 rounded-lg border px-6 py-3"
                >
                  <X size={20} />
                  Close Camera
                </button>
              </div>
            </div>
          )}

          {preview && (
            <div>
              <img
                src={preview}
                alt="Selected tomato leaf"
                className="mx-auto max-h-96 w-full rounded-xl bg-slate-50 object-contain"
              />

              <p className="mt-2 text-center text-sm text-slate-500">
                Selected: {file?.name}
              </p>

              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={resetPhoto}
                  disabled={loading}
                  className="flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-3 font-medium hover:bg-slate-50 disabled:opacity-50"
                >
                  <RefreshCw size={18} />
                  Retake / Change
                </button>

                <button
                  type="button"
                  onClick={analyzeImage}
                  disabled={loading}
                  className="flex items-center gap-2 rounded-lg bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700 disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <Loader2 className="animate-spin" size={20} />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Leaf size={20} />
                      Analyze Crop
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {error && (
            <div className="mt-5 flex items-start gap-2 rounded-lg bg-red-50 p-4 text-sm text-red-700">
              <AlertCircle size={20} className="shrink-0" />
              <span>{error}</span>
            </div>
          )}
        </div>

        {result && (
          <div className="mt-6 rounded-2xl border border-green-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-2">
              <ShieldCheck className="text-green-700" size={24} />
              <h2 className="text-xl font-bold text-slate-900">
                Analysis Result
              </h2>
            </div>

            <p className="mt-4 text-sm text-slate-500">
              Predicted Disease / Condition
            </p>

            <p className="mt-1 text-2xl font-bold text-green-700">
              {DISEASE_GUIDES[normalizeDiseaseKey(result.predicted_disease)]
                ?.name || result.predicted_disease.replace(/_/g, " ")}
            </p>

            {/* <div className="mt-4">
              <div className="mb-2 flex justify-between text-sm">
                <span>Model Confidence</span>
                <span className="font-semibold">
                  {Number(result.confidence).toFixed(2)}%
                </span>
              </div>

              <div className="h-3 overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-green-600 transition-all"
                  style={{
                    width: `${Math.min(
                      100,
                      Math.max(0, Number(result.confidence))
                    )}%`,
                  }}
                />
              </div>
            </div> */}
            <div className="mt-4">
              <div className="mb-2 flex justify-between text-sm">
                <span>Model Confidence</span>
                <span className="font-semibold">
                  {(Number(result.confidence) * 100).toFixed(2)}%
                </span>
              </div>

              <div className="h-3 overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-green-600 transition-all"
                  style={{
                    width: `${Math.min(
                      100,
                      Math.max(0, Number(result.confidence) * 100)
                    )}%`,
                  }}
                />
              </div>
            </div>

            <div className="mt-5">
              <p className="text-sm text-slate-500">Detection Status</p>
              <p className="mt-1 font-semibold text-slate-800">
                {result.status?.replace(/_/g, " ")}
              </p>
            </div>

            <div className="mt-4 rounded-lg bg-green-50 p-4">
              <h3 className="font-semibold text-green-900">
                Recommendation
              </h3>
              <p className="mt-1 text-sm text-slate-700">
                {result.recommendation}
              </p>
            </div>

            <DiseaseInformation disease={result.predicted_disease} />

            {result.top_predictions?.length > 0 && (
              <div className="mt-6">
                <h3 className="mb-3 font-semibold">Top 3 Predictions</h3>

                <div className="space-y-3">
                  {/* {result.top_predictions.map((prediction, index) => (
                    <div
                      key={`${prediction.disease}-${index}`}
                      className="flex items-center justify-between gap-3 border-b border-slate-100 pb-2"
                    >
                      <span className="text-sm text-slate-700">
                        {index + 1}.{" "}
                        {DISEASE_GUIDES[
                          normalizeDiseaseKey(prediction.disease)
                        ]?.name || prediction.disease.replace(/_/g, " ")}
                      </span>

                      <span className="whitespace-nowrap text-sm font-semibold">
                        {Number(prediction.confidence).toFixed(2)}%
                      </span>
                    </div>
                  ))} */}
                   {result.top_predictions.map((prediction, index) => {
                      const diseaseName =
                       prediction.display_name ??
                       prediction.disease ??
                       prediction.class_code ??
                       "Unknown Disease";

                      const diseaseKey = normalizeDiseaseKey(diseaseName);

                      const confidence = Number(prediction.confidence);

                      return (
                       <div
                         key={`${diseaseName}-${index}`}
                         className="flex items-center justify-between gap-3 border-b border-slate-100 pb-2"
                       >
                         <span className="text-sm text-slate-700">
                           {index + 1}.{" "}
                           {DISEASE_GUIDES[diseaseKey]?.name ||
                             diseaseName.replace(/_/g, " ")}
                         </span>

                         <span className="whitespace-nowrap text-sm font-semibold">
                           {(confidence * 100).toFixed(2)}%
                         </span>
                       </div>
                      );
                    })}
                </div>
              </div>
            )}

            <p className="mt-5 text-xs leading-relaxed text-slate-500">
              AI predictions are preliminary, not confirmed diagnoses.
              Confidence scores are not the same as real-world accuracy.
              Verify uncertain results with a qualified agricultural expert
              before taking action.
            </p>
          </div>
        )}

        <div className="mt-6">
          <Link to="/" className="text-emerald-700 underline">
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<InitialLandingScreen />} />
      <Route path="/detect" element={<CropScanPage />} />
      <Route path="/history" element={<DetectionHistory />} />
      <Route path="/chat" element={<KrishiChatAssistance />} />
      <Route path="*" element={<InitialLandingScreen />} />
    </Routes>
  );
}

